'use strict';
// Base item stats straight from GGG's game data for the current PoE2 patch -> filter-poe2/gamedata.json
//
// The official source of truth for base stats: the game client's data tables (BaseItemTypes, WeaponTypes,
// ArmourTypes; rows keyed by the metadata IDs GGG uses in its patch notes), read from GGG's own patch CDN:
//   1. patch.pathofexile2.com:13060 (the standalone client's patch server) says which patch is live and
//      where its files are (https://patch-poe2.poecdn.com/<version>/)
//   2. Bundles2/_.index.bin (~140 MB, cached per patch in user/poe2-gamedata/<version>/) says which bundle
//      holds each table; only those bundles are downloaded (~1.5 MB) - never the whole game
//   3. the tables are decoded with SnosMe's pathofexile-dat (npm, devDependency)
// poe2db reads the same files but lags a patch by hours or days; build.js uses these stats over poe2db's.
// Only stats come from here. Which bases exist and drop still comes from poe2db + GGG's posts, because the
// game files also keep removed bases (e.g. Waxing Quarterstaff is still a row in 1.0).
//
// node tools/poe2-filter/fetch-gamedata.js [--force] [--patch 1.0.0.1]
const fs = require('fs');
const net = require('net');
const path = require('path');
const { P, readJson } = require('./common');

const OUT = path.join(P.dir, 'gamedata.json');
const NAMES = path.join(P.dir, 'gamedata-names.txt'); // every item name in the game: the build drops any BaseType not in it
const CACHE = path.join(P.root, 'user', 'poe2-gamedata');
// every weapon and armour class: any class with a WeaponTypes or ArmourTypes row (minus Fishing Rods), plus these (no such rows: quivers, caster weapons)
// (2026-12-14: all classes, for the maps filter SSS-PoE2-Maps; was the 11 classes of the main filter's groups)
const EXTRA_CLASSES = ['Quivers', 'Wands', 'Staves', 'Sceptres'];
let CLASSES = [];

// Leading columns of each table we read (PoE2 layout, poe-tool-dev/dat-schema). WeaponTypes and ArmourTypes
// are listed in full: their row length must match exactly, or the layout changed and we refuse to guess.
const fr = { key: { foreign: true } }, str = { string: {} }, i32 = { integer: { unsigned: false, size: 4 } };
const arr = (t) => ({ ...t, array: true });
const TABLES = {
  BaseItemTypes: { cols: [['Id', str], ['ItemClass', fr], ['Width', i32], ['Height', i32], ['Name', str], ['InheritsFrom', str],
    ['DropLevel', i32], ['FlavourText', fr], ['Implicit_Mods', arr(fr)], ['SizeOnGround', i32], ['SoundEffect', fr], ['Tags', arr(fr)]] },
  WeaponTypes: { full: true, cols: [['BaseItemType', fr], ['CritChance', i32], ['WeaponClass', fr], ['Speed', i32],
    ['DamageMin', i32], ['DamageMax', i32], ['RangeMax', i32], ['ReloadTime', i32]] },
  ArmourTypes: { full: true, cols: [['BaseItemType', fr], ['Armour', i32], ['Evasion', i32], ['EnergyShield', i32],
    ['IncreasedMovementSpeed', i32], ['Ward', i32], ['Unknown', i32]] },
  ItemClasses: { cols: [['Id', str], ['Name', str]] },
  Tags: { cols: [['Id', str]] },
};

function patchVersion() {
  return new Promise((resolve, reject) => {
    const s = net.connect(13060, 'patch.pathofexile2.com', () => s.write(Buffer.from([1, 7])));
    s.setTimeout(15000, () => { s.destroy(); reject(new Error('patch server timeout')); });
    s.on('data', (d) => {
      s.destroy();
      // reply: length-prefixed UTF-16LE URLs at an odd offset; dropping the NULs leaves the ASCII text
      const m = /https?:\/\/[\x21-\x7e]*?\/(\d+(?:\.\d+){3,})\//.exec(d.toString('latin1').replace(/\0/g, ''));
      m ? resolve(m[1]) : reject(new Error('patch server: no version in reply'));
    });
    s.on('error', (e) => reject(new Error('patch server: ' + e.message + ' (down during a patch?)')));
  });
}

// parallel ranged download: the CDN gives ~100 KB/s per connection while a patch is fresh
async function download(url, out, conc = 12) {
  if (fs.existsSync(out)) return fs.readFileSync(out);
  const head = await fetch(url, { method: 'HEAD' });
  if (!head.ok) throw new Error(`${url}: HTTP ${head.status}`);
  const size = +head.headers.get('content-length');
  const CH = 2 * 1024 * 1024, buf = Buffer.alloc(size), chunks = [];
  for (let o = 0; o < size; o += CH) chunks.push([o, Math.min(o + CH, size) - 1]);
  let next = 0;
  async function worker() {
    while (next < chunks.length) {
      const [a, b] = chunks[next++];
      for (let tries = 0; ; tries++) {
        try {
          const r = await fetch(url, { headers: { Range: `bytes=${a}-${b}` }, signal: AbortSignal.timeout(180000) });
          const part = Buffer.from(await r.arrayBuffer());
          if (r.status !== 206 || part.length !== b - a + 1) throw new Error(`HTTP ${r.status}, ${part.length} bytes`);
          part.copy(buf, a);
          break;
        } catch (e) {
          if (tries >= 15) throw new Error(`${url} bytes ${a}-${b}: ${e.message}`);
          await new Promise((s) => setTimeout(s, 3000));
        }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(conc, chunks.length) }, worker));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out + '.part', buf);
  fs.renameSync(out + '.part', out);
  return buf;
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const pi = args.indexOf('--patch');
  const ver = pi >= 0 ? args[pi + 1] : await patchVersion();
  const old = readJson(OUT, null);
  if (old && old.patch === ver && !force) { console.log(`Game data: patch ${ver}, unchanged`); return; }

  const { FileLoader } = await import('pathofexile-dat/bundles.js');
  const { readDatFile, readColumn, getHeaderLength } = await import('pathofexile-dat/dat.js');
  const cdn = `https://patch-poe2.poecdn.com/${ver}/Bundles2/`;
  const dir = path.join(CACHE, ver);
  if (fs.existsSync(CACHE)) for (const d of fs.readdirSync(CACHE)) if (d !== ver) fs.rmSync(path.join(CACHE, d), { recursive: true, force: true });
  console.log(`Game data: patch ${ver} from ${cdn}`);
  const loader = await FileLoader.create({
    fetchFile: (name) => { console.log('  ' + name); return download(cdn + name, path.join(dir, name.replace(/\//g, '@'))); },
  });

  const t = {};
  for (const [name, def] of Object.entries(TABLES)) {
    const dat = readDatFile('.datc64', await loader.getFileContents(`Data/Balance/${name}.datc64`));
    let off = 0;
    const hdrs = def.cols.map(([n, type]) => { const h = { name: n, offset: off, type }; off += getHeaderLength(h, dat); return h; });
    if (def.full ? off !== dat.rowLength : off > dat.rowLength) {
      throw new Error(`${name}: row is ${dat.rowLength} bytes, expected ${def.full ? '' : 'at least '}${off}: the table layout changed, update TABLES`);
    }
    const cols = hdrs.map((h) => [h.name, readColumn(h, dat)]);
    t[name] = Array.from({ length: dat.rowCount }, (_, i) => Object.fromEntries(cols.map(([n, d]) => [n, d[i]])));
  }

  const weapon = new Map(t.WeaponTypes.map((w) => [w.BaseItemType, w]));
  const armour = new Map(t.ArmourTypes.map((a) => [a.BaseItemType, a]));
  const clsOf = (i) => t.ItemClasses[t.BaseItemTypes[i].ItemClass] && t.ItemClasses[t.BaseItemTypes[i].ItemClass].Name;
  CLASSES = [...new Set([...[...weapon.keys(), ...armour.keys()].map(clsOf).filter((c) => c && c !== 'Fishing Rods'), ...EXTRA_CLASSES])].sort();
  const bases = [];
  t.BaseItemTypes.forEach((b, i) => {
    if (!/^Metadata\/Items\//i.test(b.Id || '')) throw new Error(`BaseItemTypes row ${i}: Id "${b.Id}" - the table layout changed`);
    const cls = t.ItemClasses[b.ItemClass] && t.ItemClasses[b.ItemClass].Name;
    if (!CLASSES.includes(cls) || !b.Name) return;
    const w = weapon.get(i), a = armour.get(i);
    const row = { class: cls, name: b.Name, id: b.Id, dropLevel: b.DropLevel, tags: (b.Tags || []).map((k) => t.Tags[k] && t.Tags[k].Id).filter(Boolean) };
    if (w) {
      if (!(w.DamageMin >= 0 && w.DamageMin <= w.DamageMax && w.Speed >= 250 && w.Speed <= 2500)) throw new Error(`WeaponTypes: implausible row for ${b.Name}: ${JSON.stringify(w)}`);
      Object.assign(row, { phys: [w.DamageMin, w.DamageMax], aps: Math.round(100000 / w.Speed) / 100, crit: w.CritChance / 100 });
    }
    if (a) Object.assign(row, { armour: a.Armour || null, evasion: a.Evasion || null, es: a.EnergyShield || null });
    bases.push(row);
  });
  const names = [...new Set(t.BaseItemTypes.map((b) => b.Name).filter(Boolean))].sort();
  if (names.length < 3000) throw new Error(`only ${names.length} item names in the game data: something is wrong`);
  const count = (c) => bases.filter((b) => b.class === c).length;
  for (const c of ['Daggers', 'Quarterstaves', 'Body Armours', 'Helmets', 'Gloves', 'Boots']) {
    if (count(c) < 10) throw new Error(`only ${count(c)} ${c} in the game data: something is wrong, keeping the old gamedata.json`);
  }
  bases.sort((x, y) => x.class.localeCompare(y.class) || x.dropLevel - y.dropLevel || x.name.localeCompare(y.name) || x.id.localeCompare(y.id));
  const body = bases.map((b) => JSON.stringify(b)).join(',\n');
  fs.writeFileSync(OUT, `{"patch": ${JSON.stringify(ver)}, "fetched": ${JSON.stringify(new Date().toISOString())},\n` +
    `"source": "GGG patch CDN ${cdn} (game data: BaseItemTypes, WeaponTypes, ArmourTypes)",\n"bases": [\n${body}\n]}\n`);
  fs.writeFileSync(NAMES, `# patch ${ver}: every item name in GGG's BaseItemTypes (fetch-gamedata.js)\n${names.join('\n')}\n`);
  console.log(`Game data: ${names.length} item names, ${bases.length} bases (${CLASSES.map((c) => `${c} ${count(c)}`).join(', ')}) -> ${path.relative(P.root, OUT)}`);
}

main().catch((e) => { console.error('Game data FAILED: ' + e.message); process.exit(1); });
