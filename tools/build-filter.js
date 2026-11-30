'use strict';
// Builds the league-start loot filter:
//   base filter (a FilterBlade / NeverSink export, e.g. Tytykiller's melee preset)
//   + the build's key-base block on top (filter/<build>-block.filter), so those rules win over everything
//   + 3.30 fixes: drops item names that no longer exist from "BaseType ==" lists (a filter naming an
//     unknown item can fail to load), and swaps Custom sounds whose .mp3 is missing for a built-in sound.
// Usage (the .cmd launchers run this with the overlay's own Electron in Node mode):
//   node tools/build-filter.js [--league 3.29|3.30] [--strictness VERY-STRICT] [--base <file>] [--block <file>] [--out <file>] [--name <filter name>] [--no-tighten]
//                           [--price-league <poe.ninja league>] [--offline]
// --league 3.29: for playing before the 3.30 launch. No 3.30 clean-up of the base, and item names in the build
//   block that 3.29 doesn't have (the 3.30 Threads) are taken out, so the filter loads in 3.29.
// Defaults: base = NeverSink's economy-updated filter from FilterBlade at VERY-STRICT (see NEVERSINK below; --base <file>
//           uses a file as is), block = filter/sss-block.filter,
//           out  = <Documents>\My Games\Path of Exile\<name>.filter
// Section 3a of the block (bases worth selling, see tools/value-bases.js) is generated from poe.ninja prices,
// fetched on every build (default league: Covens); --offline uses the last prices in filter/base-prices.json.
const fs = require('fs');
const path = require('path');
const os = require('os');
const valueBases = require('./value-bases');
const { applyStrictness, levelOf, LEVELS } = require('./neversink-strictness');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };

// Windows' own Documents folder (the one the game uses): redirected to OneDrive on some PCs, not on others
function documentsFolder() {
  if (process.platform !== 'win32') return null;
  try {
    const out = require('child_process').execSync('reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders" /v Personal', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const m = /Personal\s+REG_(?:EXPAND_)?SZ\s+(.+)/.exec(out);
    return m ? m[1].trim().replace(/%([^%]+)%/g, (s, v) => process.env[v] ?? s) : null;
  } catch { return null; }
}

function poeFolder() {
  const home = os.homedir();
  const docs = documentsFolder();
  const game = docs && path.join(docs, 'My Games', 'Path of Exile');
  if (game && fs.existsSync(game)) return game;
  const cands = [
    path.join(home, 'OneDrive', 'Documents', 'My Games', 'Path of Exile'),
    path.join(home, 'Documents', 'My Games', 'Path of Exile'),
  ];
  // OneDrive folders with a suffix ("OneDrive - Personal")
  try {
    for (const d of fs.readdirSync(home)) if (/^OneDrive/i.test(d)) cands.push(path.join(home, d, 'Documents', 'My Games', 'Path of Exile'));
  } catch { /* ignore */ }
  return cands.find((p) => fs.existsSync(p)) || cands[0];
}

// Items removed in 3.30 (Covens of Umbra patch notes). Patterns match whole item names.
// (Allflame Embers stay in the game; Sacrifice fragments "remain but have no functionality".)
const REMOVED = [
  /Scarab/i, // all Scarabs became Threads; "Maven's Chisel of Scarabs" -> "of Threads"; Veiled Scarab -> Frayed Thread
  /^Coin of (Knowledge|Power|Skill|Restoration|Desecration)$/i, // rethemed to Soul Cores / deleted
  /^(Templar|Fruiting|Deceptive) Astrolabe$/i, // converted to Cryptic Astrolabe
  /^(Fragmented|Skittering) Delirium Orb$/i, // -> Threaded Delirium Orb
  /^Mortal (Grief|Rage|Hope|Ignorance)$/i, // -> Royal Visage
];
const isRemoved = (name) => REMOVED.some((re) => re.test(name));

// Tightening on top of NeverSink (user, 14 Nov 2026, early maps): magic/rare gear shows only on the top 2
// base ranks; low-tier bases (rank 3 / unranked) only at Unidentified Item Tier 4-5. These NeverSink rules
// are switched off by their $type/$tier tags (stable across NeverSink updates); the items then fall
// through to NeverSink's endgame hide layers. --no-tighten builds plain NeverSink.
const TIGHTEN = [
  [/\$type->gear->tiered \$tier->t[23]r3\b/, 'rank-3 bases at Item Tier 2-3'],
  [/\$type->gear->tiered \$tier->any[234]\b/, 'any other base at Item Tier 2-3'],
  [/\$type->rr \$tier->t3\b/, 'rank-3 rares, any Item Tier'],
  [/\$type->rr->amuring \$tier->t3\b/, 'low-tier rare rings/amulets'],
  [/\$type->crafting->generalgear \$tier->t3_\d+\b/, 'tier-3 ilvl 84-86 crafting bases'],
  [/\$type->endgameflasks \$tier->(earlymappingflasks|anyutility)\b/, 'every white/magic utility flask in maps'],
  // fated rares follow the same rules as every other rare (user, 14 Nov). NeverSink 8.21.0d dropped his fated
  // tier rules (t1f/t2f) but semi-strict still shows every fated rare through "fatedoverride"
  [/\$type->rr \$tier->fatedoverride\b/, 'fated rares shown regardless of base/tier'],
];

// Rules turned from Show into Hide (they keep their style, so Alt still shows them as NeverSink styles them).
// Used where switching a rule off would let the items fall into a later Show rule (cards would land in
// NeverSink's pink "restex" catch-all).
// (Currency, cards, uniques and everything else that isn't an item base follow NeverSink's VERY-STRICT as is.)
const TO_HIDE = [
  // Gold hidden, every stack size, campaign included (user, 18 Nov 2026: "hide gold")
  [/\$type->gold \$tier->\S+/, 'gold, every stack size'],
];

// NeverSink's filter as FilterBlade serves it (user, 19 Nov 2026: "his filters update based on the economy
// automatically, filterblade has the updates", then "our filter should match his strictness for everything except
// item bases"). FilterBlade keeps NeverSink's SOFT filter re-tiered by the economy ("NeverSink_AutoEcoUpdate_
// tmpstandard", version like 8.21.0g.2026.322.23 = day 322, 23:00) without any GitHub release; every strictness is
// made from it with the rules' strictness tags (tools/neversink-strictness.js, same results as his own files).
// Downloaded on every build; filter/neversink-economy-soft.filter keeps the last download for --offline builds or
// when FilterBlade can't be reached; without it, his GitHub master SOFT, and as a last resort filter/base.filter.
// Item bases stay ours: the build block's price rules (tools/value-bases.js) and TIGHTEN above.
const NEVERSINK = {
  filterblade: "https://www.filterblade.xyz/datafiles/filters/NeverSink_AutoEcoUpdate_tmpstandard/NeverSink%27s%20filter%20-%200-SOFT.filter",
  github: "https://raw.githubusercontent.com/NeverSinkDev/NeverSink-Filter/master/NeverSink%27s%20filter%20-%200-SOFT.filter",
  cache: path.join(ROOT, 'filter', 'neversink-economy-soft.filter'),
};

// Rule types taken at a different NeverSink strictness than --strictness: [regex on the rule line, levels, label].
// Uniques one level stricter (user, 20 Nov 2026: "bump up the strictness of uniques by 1 tier"): at VERY-STRICT
// that is his UBER-STRICT uniques, which hides his uniques t3 and drops the "any 5-link unique" rule.
// Essences and Legion currency (Timeless splinters, single and stacked; not Simulacrum splinters, not emblems,
// which sit in his general fragment tiers) two levels stricter (user, 21 Nov 2026: "increase the strictness of
// essences and legion currency", then "still too many essences and splinters, raise them by 1 more tier"):
// at VERY-STRICT that is his UBER-PLUS-STRICT, the strictest he has.
// All other currency one level stricter, but single Regal and Vaal Orbs stay as at --strictness (user, 21 Nov 2026:
// "i want to see regals and vaals, rest are fine. change currency as well"). Divination cards one level stricter
// (user, 29 Nov 2026: "raise the tier of strictness for cards by 1"): at VERY-STRICT that is his UBER-STRICT
// cards, which hides his t4c cards and drops the "any stack of 3+ cards" rule. Order matters: first match wins.
// Entries: [regex on the rule line, levels, label, names kept at --strictness (optional)].
const STRICTNESS_STEPS = [
  [/\$type->uniques\b/, 1, 'uniques'],
  [/\$type->divination\b/, 1, 'divination cards'],
  [/\$type->currency->essence\s/, 2, 'essences'],
  [/\$type->currency->(splinter|stackedsplintershigh|stackedsplinterslow)\s/, 2, 'Timeless splinters'],
  [/\$type->currency\b/, 1, 'other currency', ['Regal Orb', 'Vaal Orb']],
];
const strictnessSteps = STRICTNESS_STEPS.map(([re, n, , keep]) => [re, n, keep]);
const stepNote = (strictness) => STRICTNESS_STEPS.map(([, n, label, keep]) => {
  const lv = Object.keys(LEVELS).find((k) => LEVELS[k] === Math.max(-1, Math.min(5, levelOf(strictness) + n)));
  return `${label} at ${lv}${keep ? ` (except ${keep.join(', ')})` : ''}`;
}).join(', ');

async function download(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ExileGuide-filter-builder' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const text = (await r.text()).replace(/^﻿/, '');
  if (!/^# TYPE:\s*0-SOFT/m.test(text) || !/^# VERSION:/m.test(text) || text.length < 200000) throw new Error('not a NeverSink SOFT filter');
  return text;
}

/** NeverSink's SOFT filter: FilterBlade's economy update, else the saved copy, else GitHub master */
async function fetchNeverSink() {
  const errors = [];
  if (!args.includes('--offline')) {
    const hour = new Date().toISOString().slice(0, 13).replace(/\D/g, ''); // FilterBlade busts its cache hourly too
    try {
      const text = await download(`${NEVERSINK.filterblade}?cacheBust=${hour}`);
      fs.writeFileSync(NEVERSINK.cache, text);
      return { text, source: 'FilterBlade economy update, just downloaded' };
    } catch (e) { errors.push(`FilterBlade: ${e.message}`); }
  } else errors.push('offline');
  if (fs.existsSync(NEVERSINK.cache)) {
    const when = fs.statSync(NEVERSINK.cache).mtime.toISOString().slice(0, 16).replace('T', ' ');
    return { text: fs.readFileSync(NEVERSINK.cache, 'utf8'), source: `saved FilterBlade copy of ${when} UTC (${errors.join('; ')})` };
  }
  if (!args.includes('--offline')) {
    try { return { text: await download(NEVERSINK.github), source: `GitHub master, no economy update (${errors.join('; ')})` }; } catch (e) { errors.push(`GitHub: ${e.message}`); }
  }
  return { text: null, error: errors.join('; ') };
}

function tighten(lines, report) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const toHide = /^Show\b/.test(lines[i]) && TO_HIDE.find(([re]) => re.test(lines[i]));
    if (toHide) {
      report.tightened.push(toHide[1]);
      out.push(lines[i].replace(/^Show\b/, 'Hide'));
      for (i++; i < lines.length && lines[i].trim() !== ''; i++) {
        if (/^\s*(PlayAlertSound|PlayEffect|MinimapIcon|CustomAlertSound)\b/.test(lines[i])) continue; // no sound/beam/icon for hidden items
        out.push(lines[i]);
      }
      i--;
      continue;
    }
    const hit = /^(Show|Hide)\b/.test(lines[i]) && TIGHTEN.find(([re]) => re.test(lines[i]));
    if (!hit) { out.push(lines[i]); continue; }
    report.tightened.push(hit[1]);
    while (i < lines.length && lines[i].trim() !== '') out.push(`#${lines[i++]}`);
    i--;
  }
  return out;
}

// BaseType names of the active (not commented out) rules whose header matches headRe
function namesOfRules(lines, headRe) {
  const set = new Set();
  for (let i = 0; i < lines.length; i++) {
    if (!/^(Show|Hide)\b/.test(lines[i]) || !headRe.test(lines[i])) continue;
    for (let j = i + 1; j < lines.length && lines[j].trim() !== ''; j++) {
      if (/^\s*BaseType\b/.test(lines[j])) for (const m of lines[j].matchAll(/"([^"]+)"/g)) set.add(m[1]);
    }
  }
  return set;
}

function fixBaseTypes(lines, report, isBad = isRemoved) {
  // returns lines; rules whose exact-match list becomes empty are commented out
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const m = /^(\s*)BaseType\s*==\s*(.*)$/.exec(line);
    if (!m) { out.push(line); i++; continue; }
    const names = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
    const keep = names.filter((n) => !isBad(n));
    if (keep.length === names.length) { out.push(line); i++; continue; }
    report.removed.push(...names.filter(isBad));
    if (keep.length) { out.push(`${m[1]}BaseType == ${keep.map((n) => `"${n}"`).join(' ')}`); i++; continue; }
    // empty list: comment out the whole rule (back to its Show/Hide line, forward to the blank line)
    let start = out.length - 1;
    while (start >= 0 && !/^\s*(Show|Hide|Minimal)\b/.test(out[start]) && out[start].trim() !== '') start--;
    if (start >= 0 && /^\s*(Show|Hide|Minimal)\b/.test(out[start])) {
      for (let k = start; k < out.length; k++) out[k] = `#${out[k]}`;
      out.push(`#${line}`);
      i++;
      while (i < lines.length && lines[i].trim() !== '') { out.push(`#${lines[i]}`); i++; }
      report.rulesDisabled++;
    } else { out.push(`#${line}`); i++; }
  }
  return out;
}

function fixSounds(lines, folder, report) {
  return lines.map((line) => {
    const m = /^(\s*)CustomAlertSound\s+"([^"]+)"(.*)$/.exec(line);
    if (!m) return line;
    if (fs.existsSync(path.join(folder, m[2]))) return line;
    report.missingSounds.add(m[2]);
    return `${m[1]}# CustomAlertSound "${m[2]}" (file missing, built-in sound instead)\n${m[1]}PlayAlertSound 2 300`;
  }).flatMap((l) => l.split('\n'));
}

async function main() {
  const league = opt('--league', '3.30');
  const old = league !== '3.30';
  // 3.29 needs a pre-3.30 NeverSink base: the copy update-base-filter.js kept of the 8.20 export
  const oldBase = path.join(ROOT, 'filter', 'base-8.20.0b.filter');
  const base = opt('--base', old && fs.existsSync(oldBase) ? oldBase : path.join(ROOT, 'filter', 'base.filter'));
  const block = opt('--block', path.join(ROOT, 'filter', 'sss-block.filter'));
  const name = opt('--name', `SSS-Slayer-${league}`);
  const folder = poeFolder();
  const out = opt('--out', path.join(folder, `${name}.filter`));
  const report = { removed: [], rulesDisabled: 0, missingSounds: new Set(), tightened: [] };

  // custom sounds travel with the app (filter\sounds in OneDrive) and are copied next to the filter on this PC
  const soundDir = path.join(ROOT, 'filter', 'sounds');
  let copied = 0;
  try {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    for (const f of fs.readdirSync(soundDir)) {
      if (!/\.(mp3|wav)$/i.test(f)) continue;
      const dst = path.join(path.dirname(out), f);
      const src = path.join(soundDir, f);
      if (!fs.existsSync(dst) || fs.statSync(dst).size !== fs.statSync(src).size) { fs.copyFileSync(src, dst); copied++; }
    }
  } catch { /* no sounds folder */ }
  if (copied) console.log(`Copied ${copied} sound files to ${path.dirname(out)}`);

  // 3.30 without --base: NeverSink's economy-updated filter from FilterBlade at --strictness (default VERY-STRICT)
  const strictness = opt('--strictness', 'VERY-STRICT');
  let baseText;
  let sourceNote = '';
  if (!old && !opt('--base')) {
    const ns = await fetchNeverSink();
    if (ns.text) {
      baseText = applyStrictness(ns.text, strictness, strictnessSteps);
      const v = (ns.text.match(/^# VERSION:\s*(\S+)/m) || [])[1] || '?';
      sourceNote = `  base: NeverSink ${v} ${strictness}, ${stepNote(strictness)} (${ns.source})`;
    } else {
      baseText = applyStrictness(fs.readFileSync(base, 'utf8').replace(/^﻿/, ''), strictness, strictnessSteps);
      sourceNote = `  base: NO online NeverSink filter (${ns.error}); filter/base.filter at ${strictness}, ${stepNote(strictness)} instead`;
    }
  } else baseText = fs.readFileSync(base, 'utf8').replace(/^﻿/, '');
  // a previously built filter can be used as the base: strip the old block first
  const stripped = baseText.replace(/#=+ BUILD BLOCK START[\s\S]*?#=+ BUILD BLOCK END[^\n]*\n?/g, '');
  let lines = stripped.split(/\r?\n/);
  if (!old) lines = fixBaseTypes(lines, report);
  // (not for --block none: "Build Loot Filter UberStrict.cmd" writes NeverSink's filter as its own tools left it)
  if (!old && block !== 'none' && !args.includes('--no-tighten')) lines = tighten(lines, report);
  lines = fixSounds(lines, path.dirname(out), report);

  if (block === 'none') {
    // just the base (e.g. a plain NeverSink download) with the 3.30 / sound fixes, no build block
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, lines.join('\r\n'));
    console.log(`Wrote ${out}\n  no build block (--block none); base ${path.basename(base)}`);
    if (report.removed.length) console.log(`  3.30: removed ${new Set(report.removed).size} item names that no longer exist`);
    if (report.missingSounds.size) console.log(`  ${report.missingSounds.size} custom sounds use built-in alert sounds instead.`);
    return;
  }
  let blockText = fs.readFileSync(block, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n').trimEnd();
  const blockReport = { removed: [], rulesDisabled: 0 };
  if (old) {
    // every real item of the old league is named somewhere in its NeverSink filter: drop block names it lacks
    const known = new Set([...stripped.matchAll(/"([^"]+)"/g)].map((x) => x[1]));
    blockText = fixBaseTypes(blockText.split('\n'), blockReport, (n) => !known.has(n)).join('\n');
  }
  // 3a: bases worth selling (3.30 only; without any prices the section is left out, so nothing gets hidden)
  let valueNote = '';
  if (blockText.includes('#%VALUE_BASES%')) {
    let section = ['# 3a. (bases worth selling: left out, see the build log)'];
    let rareSection = ['# 3c. (rares by Item Tier: left out, see the build log)'];
    if (!old) {
      const cache = path.join(ROOT, 'filter', 'base-prices.json');
      const prices = args.includes('--offline')
        ? { ...JSON.parse(fs.existsSync(cache) ? fs.readFileSync(cache, 'utf8') : '{"lines":null}'), fresh: false, error: 'offline' }
        : await valueBases.fetchPrices(opt('--price-league', 'Covens'), cache);
      if (prices.lines) {
        // NeverSink's base ranks (its tiered-gear rules; t2r3/t3r3 are switched off by TIGHTEN, t4r3/t5r3 stay)
        const ranks = {
          best: namesOfRules(lines, /\$type->gear->tiered \$tier->t\dr1\b/),
          top2: namesOfRules(lines, /\$type->gear->tiered \$tier->t\dr[12]\b/), // rank 1 or 2: rare Tier 4+
        };
        const r = valueBases.buildRules(prices, { ranks });
        section = r.lines;
        rareSection = r.rareLines;
        valueNote = `  bases worth selling: ${r.bases} base/influence pairs worth ${r.min}c+ (NeverSink rank 1, ${r.bestCount} bases); magic/rare Tier 5: ${r.good} of them; rare Tier 4+: ${r.ten} rank 1-2 bases worth ${r.min}c+; ${r.rules} rules from poe.ninja ${prices.league} prices of ${prices.fetched.slice(0, 16).replace('T', ' ')} UTC${prices.fresh ? '' : ` (cached copy: ${prices.error})`}`;
      } else valueNote = `  bases worth selling: LEFT OUT, no poe.ninja prices (${prices.error}) and no cached copy`;
    }
    blockText = blockText.replace(/^.*#%VALUE_BASES%.*$/m, section.join('\n').trimEnd());
    blockText = blockText.replace(/^.*#%VALUE_RARES%.*$/m, rareSection.join('\n').trimEnd());
  }
  const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const blockLines = [
    '#=============================================================================================================== BUILD BLOCK START',
    `# Static Strike Slayer key bases${old ? ` (${league} version: 3.30-only items left out)` : ' + 3.30 fixes'}. Built ${stamp} from ${path.basename(base)} by ExileGuide\\tools\\build-filter.js`,
    '# Edit filter\\sss-block.filter and run "Build Loot Filter.cmd" again; do not edit this part here.',
    ...blockText.split('\n'),
    '#=============================================================================================================== BUILD BLOCK END',
    '',
  ];
  // insert before the first rule, so the block overrides everything below it
  const first = lines.findIndex((l) => /^\s*(Show|Hide|Minimal)\b/.test(l));
  lines.splice(first < 0 ? 0 : first, 0, ...blockLines);

  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, lines.join('\r\n'));

  const uniq = [...new Set(report.removed)];
  console.log(`Wrote ${out}`);
  console.log(`  build block: ${blockText.split('\n').filter((l) => /^\s*(Show|Hide)\b/.test(l)).length} rules from ${path.basename(block)}`);
  if (old) console.log(`  ${league}: left out ${blockReport.removed.length} item names of the build block that ${league} doesn't have${blockReport.removed.length ? ` (${blockReport.removed.slice(0, 4).join(', ')}${blockReport.removed.length > 4 ? ', ...' : ''})` : ''}; ${blockReport.rulesDisabled} rules disabled`);
  else console.log(`  3.30: removed ${uniq.length} item names that no longer exist${uniq.length ? ` (${uniq.slice(0, 6).join(', ')}${uniq.length > 6 ? ', ...' : ''})` : ''}; ${report.rulesDisabled} rules left empty were disabled`);
  if (report.tightened.length) {
    const n = {};
    for (const w of report.tightened) n[w] = (n[w] || 0) + 1;
    console.log(`  tightened: ${report.tightened.length} NeverSink rules switched off (${Object.entries(n).map(([w, c]) => `${c} x ${w}`).join('; ')})`);
  }
  if (sourceNote) console.log(sourceNote);
  if (valueNote) console.log(valueNote);
  if (report.missingSounds.size) console.log(`  ${report.missingSounds.size} custom sounds of the base filter use built-in alert sounds instead (no sound pack installed).`);
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
