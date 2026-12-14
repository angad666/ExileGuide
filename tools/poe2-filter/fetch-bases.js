'use strict';
// PoE2 item bases from poe2db.tw -> filter-poe2/bases.json.
//
//   node tools/poe2-filter/fetch-bases.js [--full]
//
// Reads each class page in CLASSES (the base list with damage, attack speed, defences and requirements), then each
// base's own page for its DropLevel, Tags and metadata path. Only bases poe2db lists are ever used (the user's rule:
// "only use bases verified to be in game via poe2db or the official patch notes"). A base counts as droppable unless
// its tags say otherwise (not_for_sale, etc.) - see NOT_DROPPABLE_TAGS.
//
// Detail pages are cached in bases.json by href and only fetched for bases that are new or whose class-page stats
// changed; --full fetches every detail page again. If poe2db cannot be reached, bases.json is left as it is and the
// script exits 1 (the daily update then builds with the bases it already has).
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'filter-poe2', 'bases.json');
const SITE = 'https://poe2db.tw/us/';
const TRADE_ITEMS = 'https://www.pathofexile.com/api/trade2/data/items';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';

// poe2db page -> the in-game item Class (what a filter's Class condition matches)
const CLASSES = {
  Daggers: 'Daggers',
  Quarterstaves: 'Quarterstaves',
  Body_Armours: 'Body Armours',
  Helmets: 'Helmets',
  Gloves: 'Gloves',
  Boots: 'Boots',
  Bucklers: 'Bucklers',
  Foci: 'Foci',
  // every other weapon / armour class (2026-12-14, for the maps filter SSS-PoE2-Maps: best bases of all classes)
  Tower_Shields: 'Tower Shields', Crest_Shields: 'Crest Shields', Targes: 'Targes', Quivers: 'Quivers',
  Claws: 'Claws', One_Hand_Swords: 'One Hand Swords', One_Hand_Axes: 'One Hand Axes', One_Hand_Maces: 'One Hand Maces',
  Spears: 'Spears', Flails: 'Flails', Bows: 'Bows', Crossbows: 'Crossbows', Traps: 'Traps', Talismans: 'Talismans',
  Two_Hand_Swords: 'Two Hand Swords', Two_Hand_Axes: 'Two Hand Axes', Two_Hand_Maces: 'Two Hand Maces',
  Wands: 'Wands', Staves: 'Staves', Sceptres: 'Sceptres',
};
// tags that mean the base never drops as a plain base (skill-made weapons, quest items, unique-only bases)
const NOT_DROPPABLE_TAGS = ['not_for_sale', 'unique_only', 'demigods', 'quest'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (html) => decode(html.replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, ''));

async function get(page, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(SITE + page, { headers: { 'User-Agent': UA } });
      if (r.ok) return await r.text();
      if (r.status === 404) throw Object.assign(new Error(`404 ${page}`), { fatal: true });
      throw new Error(`${r.status} ${page}`);
    } catch (e) {
      if (e.fatal || i >= tries) throw e;
      await sleep(2000 * i);
    }
  }
}

// item cards on a class page: <a class="whiteitem ..." href="Simple_Dagger">Simple Dagger</a><div>props</div>
function parseClassPage(html) {
  const out = [];
  const re = /<div class="flex-grow-1 ms-2"><a class="whiteitem ([^"]*)"[^>]*href="([^"]+)">([^<]+)<\/a><div>([\s\S]*?)<\/div><\/div><\/div><\/div>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, , href, name, body] = m;
    const props = {};
    for (const line of text(body).split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) props[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    const range = (k) => { const v = /^(\d+)-(\d+)$/.exec(props[k] || ''); return v ? [+v[1], +v[2]] : null; };
    const num = (k) => (props[k] != null && !isNaN(parseFloat(props[k])) ? parseFloat(props[k]) : null);
    const req = props.Requires || '';
    const stat = (s) => +((new RegExp(`(\\d+) ${s}\\b`).exec(req) || [])[1] || 0);
    out.push({
      name: decode(name).trim(), href,
      phys: range('Physical Damage'), fire: range('Fire Damage'), cold: range('Cold Damage'), lightning: range('Lightning Damage'), chaos: range('Chaos Damage'),
      aps: num('Attacks per Second'), crit: num('Critical Hit Chance'),
      armour: num('Armour'), evasion: num('Evasion Rating'), es: num('Energy Shield'), block: num('Block chance'),
      reqLevel: +((/Level (\d+)/.exec(req) || [])[1] || 1), reqStr: stat('Str'), reqDex: stat('Dex'), reqInt: stat('Int'),
    });
  }
  return out;
}

// DropLevel / Tags / Type from a base's own page: name-value cards
//   <div class="name">DropLevel <span ...></span></div>\n<div class="value">65</div>
function parseDetail(html) {
  const cards = {};
  const re = /<div class="name">([\s\S]*?)<\/div>\s*<div class="value">([\s\S]*?)<\/div>/g;
  let m;
  while ((m = re.exec(html))) { const k = text(m[1]).trim(); if (!(k in cards)) cards[k] = text(m[2]).trim(); }
  const field = (k) => (k in cards ? cards[k] : null);
  return {
    dropLevel: +(field('DropLevel') || 0) || null,
    tags: (field('Tags') || '').split(',').map((s) => s.trim()).filter(Boolean),
    type: field('Type'),
  };
}

async function main() {
  const full = process.argv.includes('--full');
  const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { bases: [] };
  const prevByKey = new Map(prev.bases.map((b) => [b.href + '|' + b.statKey, b]));
  const bases = [];
  for (const [page, cls] of Object.entries(CLASSES)) {
    const rows = parseClassPage(await get(page));
    if (!rows.length) throw new Error(`no bases parsed from ${page} (poe2db layout changed?)`);
    for (const r of rows) {
      r.class = cls;
      r.statKey = JSON.stringify([r.phys, r.fire, r.cold, r.lightning, r.chaos, r.aps, r.crit, r.armour, r.evasion, r.es, r.reqLevel]);
      bases.push(r);
    }
    console.log(`${page}: ${rows.length} rows`);
    await sleep(500);
  }
  // detail pages: one per href (variants of one base share a page)
  const detail = new Map();
  for (const b of prev.bases) if (b.detail) detail.set(b.href, b.detail);
  const need = [...new Set(bases.filter((b) => full || !prevByKey.has(b.href + '|' + b.statKey) || !detail.has(b.href)).map((b) => b.href))];
  for (const href of need) {
    try { detail.set(href, parseDetail(await get(href))); } catch (e) { console.log(`  detail ${href}: ${e.message}`); }
    await sleep(250);
  }
  console.log(`detail pages fetched: ${need.length}`);

  // second, official check: the base must also be a type in GGG's trade data (pathofexile.com/api/trade2/data/items)
  let tradeTypes = prev.tradeTypes || null;
  try {
    const r = await fetch(TRADE_ITEMS, { headers: { 'User-Agent': UA } });
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    tradeTypes = [...new Set(j.result.filter((g) => ['weapon', 'armour'].includes(g.id))
      .flatMap((g) => g.entries).filter((e) => !(e.flags && e.flags.unique)).map((e) => e.type))].sort();
    console.log(`GGG trade data: ${tradeTypes.length} weapon/armour base types`);
  } catch (e) {
    console.log(`GGG trade data unavailable (${e.message}): ${tradeTypes ? 'using the previous list' : 'no list, trade check skipped'}`);
  }
  const inTrade = tradeTypes ? new Set(tradeTypes) : null;

  for (const b of bases) {
    b.detail = detail.get(b.href) || null;
    const tags = b.detail ? b.detail.tags : [];
    b.droppable = !!b.detail && !tags.some((t) => NOT_DROPPABLE_TAGS.includes(t));
    b.runeforged = tags.includes('runeforged') || /^Rune(forged|mastered|father's) /.test(b.name);
    // a class page lists stat variants of one base under one href; they are not separate in-game base types
    b.variant = bases.filter((o) => o.href === b.href).length > 1;
    b.inTrade = inTrade ? inTrade.has(b.name) : null;
    // what the filter may use: droppable on poe2db, a plain base (not a crafted Runeforged one), and a GGG trade type
    b.verified = b.droppable && !b.runeforged && !b.variant && b.inTrade !== false;
  }
  // one base per line (readable git diffs); rewritten only when something besides the date changed
  const body = (fetched) => `{"source": "poe2db.tw + pathofexile.com/api/trade2/data/items", "fetched": "${fetched}",\n`
    + `"tradeTypes": ${JSON.stringify(tradeTypes)},\n"bases": [\n${bases.map((b) => JSON.stringify(b)).join(',\n')}\n]}\n`;
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  const changed = old !== body(prev.fetched || '');
  if (changed) {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, body(new Date().toISOString()));
  }
  const was = new Map((prev.bases || []).filter((b) => b.verified).map((b) => [b.class + '|' + b.name, b]));
  const now = new Map(bases.filter((b) => b.verified).map((b) => [b.class + '|' + b.name, b]));
  const added = [...now.keys()].filter((k) => !was.has(k)), removed = [...was.keys()].filter((k) => !now.has(k));
  const restat = [...now.keys()].filter((k) => was.has(k) && was.get(k).statKey !== now.get(k).statKey);
  console.log(`bases.json: ${bases.length} rows, ${now.size} verified bases${changed ? '' : ' (unchanged)'}`);
  if (prev.bases && prev.bases.length) {
    if (added.length) console.log(`  new verified bases: ${added.join(', ')}`);
    if (removed.length) console.log(`  no longer verified: ${removed.join(', ')}`);
    if (restat.length) console.log(`  stats changed: ${restat.join(', ')}`);
  }
}

main().catch((e) => { console.error(`fetch-bases FAILED: ${e.message}`); process.exit(1); });
