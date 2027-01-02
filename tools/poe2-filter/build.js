'use strict';
// Builds the user's PoE2 filter: NeverSink's newest filter at the configured strictness + our top-base highlights.
//
//   node tools/poe2-filter/build.js [--no-install]
//
// Inputs (all in filter-poe2/): config.json (the user's rules), bases.json (fetch-bases.js), neversink-soft.filter
// (fetch-neversink.js). Output: filter-poe2/<outputName> and highlights.md (which bases light up where), and a copy in
// Documents\My Games\Path of Exile 2\ unless --no-install.
//
// Highlights: for each config group (a Class, optionally a defence tag, a metric, top N), the bases that are the top N
// by the metric among those an item of that item level can be (base drop level <= item level), as an ItemLevel ladder.
// Keyed on the item's own level, not AreaLevel: monsters drop items a level or more above the zone (2026-12-12: a
// Face Mask, drop level 10, dropped in an area level 9 zone and was missed by the AreaLevel ladder). poe2wiki.net/wiki/Item:
// drops are at the monster level (= area level), +1 item level from rare monsters, +2 from unique monsters; chests
// drop at the area level. Matching ItemLevel covers all of those exactly. Character level
// tracks area level, so in every zone the best bases the character can find (and equip) light up,
// and lower ones stop being highlighted as the campaign moves on. Ties for the Nth place are all included.
// The block goes right before NeverSink's [[0600]] hiding rules: his gold / exotic / exceptional (quality, sockets) /
// recombinator / rare decorator rules above it keep their own look, and nothing below can hide a top base.
const fs = require('fs');
const path = require('path');
const { P, readJson, header, poe2Folder } = require('./common');
const { applyStrictness, LEVELS } = require('../neversink-strictness');
const { MARK: GOLD, addGoldRules, report: goldReport } = require('./gold');
const { loadGgg, loadGameData, eligibleBases, sanitizeNeverSink, unknownNames } = require('./ggg');
const craft = require('./craft');

const MARK = 'SSS';
const MAX_AREA = 100;

const avg = (r) => (r ? (r[0] + r[1]) / 2 : 0);
function metricFn(name, pool, g = {}) {
  if (name === 'physDps') return (b) => +(avg(b.phys) * (b.aps || 0)).toFixed(1);
  if (name === 'es') return (b) => b.es || 0;
  if (name === 'evasion') return (b) => b.evasion || 0;
  if (name === 'armour') return (b) => b.armour || 0;
  if (name === 'evasionEs') {
    // hybrid: each defence relative to the best of its kind in this group, so neither one dominates by scale
    const mev = Math.max(...pool.map((b) => b.evasion || 0)) || 1, mes = Math.max(...pool.map((b) => b.es || 0)) || 1;
    return (b) => ((b.evasion && b.es) ? +((b.evasion / mev + b.es / mes) / 2 * 100).toFixed(1) : 0);
  }
  if (name === 'defence') {
    // g.stats (armour / evasion / es): one stat = its value; hybrids = each stat relative to the best of its kind
    // in this group, averaged (maps filter: every armour defence type)
    const st = g.stats || [];
    const max = Object.fromEntries(st.map((k) => [k, Math.max(...pool.map((b) => b[k] || 0)) || 1]));
    return (b) => (st.length && st.every((k) => b[k] > 0)
      ? (st.length === 1 ? b[st[0]] : +(st.reduce((a, k) => a + b[k] / max[k], 0) / st.length * 100).toFixed(1)) : 0);
  }
  throw new Error(`unknown metric ${name}`);
}
const metricText = (g, b) => (g.metric === 'defence' ? g.stats.map((k) => `${b[k]} ${{ armour: 'AR', evasion: 'EV', es: 'ES' }[k]}`).join(' / ') : (g.metric === 'physDps' ? `${(avg(b.phys) * b.aps).toFixed(1)} pDPS` : g.metric === 'es' ? `${b.es} ES`
  : g.metric === 'evasionEs' ? `${b.evasion} EV / ${b.es} ES` : `${b[g.metric]}`));

// [{from, to, bases: [base]}] for one group
function ladder(g, bases) {
  const inGroup = (b) => b.class === g.class && (!g.tag || b.detail.tags.includes(g.tag));
  const pool = bases.filter((b) => !b.provisional && inGroup(b));
  // new in GGG's patch post but no stats on poe2db yet: highlighted at every item level until they can be ranked
  const provisional = bases.filter((b) => b.provisional && inGroup(b));
  const score = metricFn(g.metric, pool, g);
  const bands = [];
  for (let L = 1; L <= MAX_AREA; L++) {
    const ok = pool.filter((b) => (b.detail.dropLevel || b.reqLevel) <= L && b.reqLevel <= L && score(b) > 0)
      .sort((a, b) => score(b) - score(a) || a.reqLevel - b.reqLevel || a.name.localeCompare(b.name));
    if (!ok.length) continue;
    const cut = score(ok[Math.min(g.top, ok.length) - 1]);
    const top = ok.filter((b, i) => i < g.top || score(b) === cut);
    const key = top.map((b) => b.name).sort().join('|');
    const last = bands[bands.length - 1];
    // rank 1 = the best score in this zone (ties share it); everything else in the top N is 2nd best
    const bestScore = score(top[0]);
    const best = top.filter((b) => score(b) === bestScore), second = top.filter((b) => score(b) !== bestScore);
    const rankKey = best.map((b) => b.name).sort().join('|') + '>' + second.map((b) => b.name).sort().join('|');
    if (last && last.key === key && last.rankKey === rankKey && last.to === L - 1) last.to = L;
    else bands.push({ from: L, to: L, key, rankKey, bases: top, best, second });
  }
  if (bands.length) bands[bands.length - 1].to = null; // the last band is open-ended
  return { pool, bands, provisional };
}

function renderBlock(cfg, results) {
  const out = [
    '#===============================================================================================================',
    `# [[${MARK}]] Top base highlights (generated by ExileGuide tools/poe2-filter/build.js from filter-poe2/config.json)`,
    '#   Item level ladder: for each item level, the top bases an item of that level can be. See filter-poe2/highlights.md.',
    '#===============================================================================================================',
    '',
  ];
  for (const { g, bands, provisional } of results) {
    out.push(`# ${g.label}`);
    if (provisional.length) {
      for (const rarity of cfg.highlightRarities) {
        out.push(`Show # ${MARK} ${g.id} NEW-UNRANKED ${rarity} (new in GGG's patch post, no stats on poe2db yet)`);
        out.push(`\tClass == "${g.class}"`);
        out.push(`\tBaseType == ${provisional.map((b) => `"${b.name}"`).join(' ')}`);
        out.push(`\tRarity ${rarity}`);
        out.push(`\tSetTextColor ${cfg.rarityTextColor[rarity]}`);
        for (const l of cfg.styles[g.style].second[rarity]) out.push(`\t${l}`);
        out.push('');
      }
    }
    for (const band of bands) {
      for (const [rank, list] of [['best', band.best], ['second', band.second]]) {
        if (!list.length) continue;
        for (const rarity of cfg.highlightRarities) {
          out.push(`Show # ${MARK} ${g.id} IL${band.from}${band.to ? '-' + band.to : '+'} ${rank === 'best' ? 'BEST' : '2ND'} ${rarity}`);
          out.push(`\tItemLevel >= ${band.from}`);
          if (band.to) out.push(`\tItemLevel <= ${band.to}`);
          out.push(`\tClass == "${g.class}"`);
          out.push(`\tBaseType == ${list.map((b) => `"${b.name}"`).join(' ')}`);
          out.push(`\tRarity ${rarity}`);
          out.push(`\tSetTextColor ${cfg.rarityTextColor[rarity]}`);
          for (const l of cfg.styles[g.style][rank][rarity]) out.push(`\t${l}`);
          out.push('');
        }
      }
    }
  }
  // cfg.classRules: pickups with no base stat to rank (caster weapons, jewellery by implicit), campaign only
  for (const r of cfg.classRules || []) {
    out.push(`# ${r.label}`);
    for (const [rarity, rank] of Object.entries(r.rarities)) {
      out.push(`Show # ${MARK} ${r.id} ${rank === 'best' ? 'BEST' : '2ND'} ${rarity}`);
      if (r.maxAreaLevel) out.push(`\tAreaLevel <= ${r.maxAreaLevel}`);
      out.push(`\tClass == "${r.class}"`);
      if (r.bases) out.push(`\tBaseType == ${r.bases.map((n) => `"${n}"`).join(' ')}`);
      out.push(`\tRarity ${rarity}`);
      out.push(`\tSetTextColor ${cfg.rarityTextColor[rarity]}`);
      for (const l of cfg.styles[r.style][rank][rarity]) out.push(`\t${l}`);
      out.push('');
    }
  }
  return out;
}

function renderReport(cfg, ns, results, gamePatch) {
  const lines = [
    '# PoE2 filter: highlighted bases',
    '',
    `Generated by \`tools/poe2-filter/build.js\`. NeverSink ${ns.version} (${ns.source}) at ${cfg.strictness}.`,
    `Stats: ${gamePatch ? `GGG's game data for patch ${gamePatch} (filter-poe2/gamedata.json), poe2db.tw where the game data has no row` : 'poe2db.tw'}.`,
    'Bases: poe2db.tw, checked against GGG trade data (pathofexile.com/api/trade2/data/items) and overridden by GGG\'s item filter',
    'posts in filter-poe2/ggg/ (removed bases out, renamed bases renamed, new classes = GGG\'s list); Runeforged/crafted variants excluded.',
    'A band is the item level range where those bases are the top picks (base drop level <= item level; items drop at about the area level, sometimes a little above).',
    'Best = highest score in the zone (ties share it): loud style + currency drop sound (Chaos/Exalted tier). 2nd best: quieter style.',
    '',
  ];
  for (const { g, bands, provisional } of results) {
    lines.push(`## ${g.label}`, '', '| Item level | Best (loud) | 2nd best |', '|---|---|---|');
    if (provisional.length) lines.push(`| any (provisional) | - | ${provisional.map((x) => x.name).join(', ')}: new, no stats yet, highlighted until they can be ranked |`);
    const cell = (list) => list.map((x) => `${x.name} (L${x.reqLevel}, ${metricText(g, x)})`).join(', ') || '-';
    for (const b of bands) lines.push(`| ${b.from}${b.to ? '-' + b.to : '+'} | ${cell(b.best)} | ${cell(b.second)} |`);
    lines.push('');
  }
  if ((cfg.classRules || []).length) {
    lines.push('## Campaign pickups (no base stat to rank)', '', '| What | Bases | Area level | Loud | Quiet |', '|---|---|---|---|---|');
    for (const r of cfg.classRules) {
      const of = (rank) => Object.keys(r.rarities).filter((k) => r.rarities[k] === rank).join(', ') || '-';
      lines.push(`| ${r.label} | ${r.bases ? r.bases.join(', ') : 'all'} | ${r.maxAreaLevel ? `up to ${r.maxAreaLevel}` : 'any'} | ${of('best')} | ${of('second')} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

// cfg.hideTiers: regexes on a rule's first line ("$type->uniques $tier->hideable"). Each live Show rule that matches
// becomes a Hide rule without sound, beam or minimap icon, the way FilterBlade hides a tier. A regex that matches
// no Show rule at all fails the build (NeverSink renamed or dropped the tier: the config needs a look); one whose only
// rule is commented out (#Show, tier emptied by an economy build) is skipped with a note.
// An entry can be { match, keep: [names] }: a copy of the Show rule for just those BaseType names goes in front of the
// Hide, so they keep NeverSink's look (user 2026-12-20: single Simulacrum Splinters, which are rare).
function hideTiers(text, list) {
  if (!list || !list.length) return text;
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(eol);
  const res = list.map((e) => (typeof e === 'string' ? { match: e } : e)).map((e) => ({ s: e.match, re: new RegExp(e.match), keep: e.keep || [], n: 0 }));
  const out = [];
  const FX = /^\s*(PlayAlertSound|PlayAlertSoundPositional|CustomAlertSound|MinimapIcon|PlayEffect)\b/;
  for (let i = 0; i < lines.length; i++) {
    const r = /^Show\b/.test(lines[i]) && res.find((x) => x.re.test(lines[i]));
    if (!r) { out.push(lines[i]); continue; }
    r.n++;
    let end = i + 1;
    while (end < lines.length && lines[end].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[end])) end++;
    const rule = lines.slice(i, end);
    const names = ((rule.find((l) => /^\s*BaseType\b/.test(l)) || '').match(/"[^"]+"/g) || []).filter((n) => r.keep.includes(n.slice(1, -1)));
    if (r.keep.length && names.length !== r.keep.length) throw new Error(`hideTiers: ${r.s} no longer names all of ${r.keep.join(', ')}`);
    if (names.length) {
      out.push(rule[0] + ' !sss_kept', ...rule.slice(1).map((l) => (/^\s*BaseType\b/.test(l) ? l.replace(/(BaseType\s*(==)?\s*).*/, `$1${names.join(' ')}`) : l)), '');
    }
    out.push(rule[0].replace(/^Show/, 'Hide') + ' !sss_hidden_tier', ...rule.slice(1).map((l) => (FX.test(l) ? '#' + l : l)));
    i = end - 1;
  }
  // an economy build can empty a tier (its items re-tiered elsewhere): NeverSink then comments the rule out (#Show).
  // Nothing to hide that day; only a tier that is gone altogether (renamed / dropped) needs a look at the config.
  const unmatched = res.filter((x) => !x.n);
  const empty = unmatched.filter((x) => lines.some((l) => /^#Show\b/.test(l) && x.re.test(l)));
  if (empty.length) console.log(`hideTiers: tier empty in this NeverSink build (rule commented out), nothing to hide: ${empty.map((x) => x.s).join(', ')}`);
  const none = unmatched.filter((x) => !empty.includes(x)).map((x) => x.s);
  if (none.length) throw new Error(`hideTiers: no NeverSink rule matches ${none.join(', ')} (his tiers changed?)`);
  return out.join(eol);
}

// cfg.muteTiers: regexes on a rule's first line. Live Show rules that match keep their look, beam and icon but make no
// sound: the alert is commented out and the game's own drop sound is off (user 2027-01-01: lowest currency tiers).
function muteTiers(text, list) {
  if (!list || !list.length) return text;
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const res = list.map((s) => ({ s, re: new RegExp(s), n: 0 }));
  let on = false;
  const out = [];
  for (const l of text.split(eol)) {
    if (/^#?(Show|Hide|Minimal)\b/.test(l)) {
      const r = /^Show\b/.test(l) && res.find((x) => x.re.test(l));
      on = !!r;
      if (r) { r.n++; out.push(l + ' !sss_muted', '\tDisableDropSound True'); continue; }
    }
    out.push(on && /^\s*(PlayAlertSound|PlayAlertSoundPositional|CustomAlertSound|DisableDropSound)\b/.test(l) ? '#' + l : l);
  }
  const none = res.filter((x) => !x.n).map((x) => x.s);
  if (none.length) console.log(`WARNING: muteTiers: no live NeverSink rule matches ${none.join(', ')}`);
  return out.join(eol);
}

// Shared by build.js and build-maps.js: config checks, bases, and NeverSink's filter at cfg.strictness with GGG's
// patch fixes and the untiered-unique rule. Returns lines (no header yet) and what the caller needs to add its block.
function prepare(cfg) {
  if (!(cfg.strictness in LEVELS)) throw new Error(`strictness "${cfg.strictness}" is not one of ${Object.keys(LEVELS).join(', ')}`);
  const data = readJson(P.bases);
  if (!data) throw new Error('missing filter-poe2/bases.json: run tools/poe2-filter/fetch-bases.js');
  if (!fs.existsSync(P.neversink)) throw new Error('missing filter-poe2/neversink-soft.filter: run tools/poe2-filter/fetch-neversink.js');
  const ns = readJson(P.neversinkMeta, {});
  const soft = fs.readFileSync(P.neversink, 'utf8');
  ns.version = ns.version || header(soft, 'VERSION');

  const ggg = loadGgg();
  const eligible = eligibleBases(data.bases, ggg);
  const game = loadGameData();

  // GGG's patch data first: NeverSink's filter may still name removed items or split classes
  // cfg.stricterRules: [{ match: <regex on the rule's first line>, levels: n }] puts those NeverSink rules n levels stricter
  const steps = (cfg.stricterRules || []).map((s) => [new RegExp(s.match), s.levels]);
  const strict = muteTiers(hideTiers(applyStrictness(soft, cfg.strictness, steps), cfg.hideTiers), cfg.muteTiers);
  // then the game's own item list: names neither GGG's post nor NeverSink has caught up with yet
  const unknown = game.names ? [...unknownNames(strict, game.names)].filter((n) => !ggg.renamed[n] && !ggg.removed.has(n)) : [];
  if (unknown.length) console.log(`Not in the game data ${game.patch}, taken out of NeverSink's part: ${unknown.join(', ')}`);
  const clean = sanitizeNeverSink(strict, { ...ggg, removed: new Set([...ggg.removed, ...unknown]) });
  const fx = clean.stats;
  console.log(`GGG patch fixes on NeverSink (${ggg.sources.join(', ') || 'none'}): ${fx.removedNames} removed names taken out, ${fx.renamedNames} renamed, ${fx.splitClasses} split classes expanded, ${fx.rulesOff} emptied rules switched off`);
  const lines = clean.text.split(/\r?\n/);
  // unique gear on a base NeverSink's unique tier lists don't know yet (new bases of a patch) would land on his pink
  // "unknown item" safety rule: give it his tier 3 unique look instead, just above that rule
  const uq = cfg.untieredUniques;
  if (uq && uq.enabled) {
    const fin = lines.findIndex((l) => /^Hide # \$type->hidelayer \$tier->final\b/.test(l));
    const cls = fin >= 0 ? lines.slice(fin + 1, fin + 6).find((l) => /^\s*Class\b/.test(l)) : null;
    const pink = lines.findIndex((l) => /^Show # \$type->uniques \$tier->restex\b/.test(l));
    if (!cls || pink < 0) console.log('WARNING: NeverSink final hide rule or unknown-unique rule not found: untiered uniques not styled');
    else lines.splice(pink, 0, `Show # ${MARK}-UNTIERED-UNIQUE (unique gear on a base NeverSink's unique tiers don't list yet)`,
      '\tRarity Unique', `\t${cls.trim()}`, ...uq.style.map((l) => `\t${l}`), '');
  }
  return { data, ns, ggg, eligible, game, fx, soft, lines };
}

// index of the line where a block goes in front of NeverSink's section [[id]] (its "#====" line above the title)
function sectionStart(lines, id) {
  const at = lines.findIndex((l, i) => new RegExp(`^# \\[\\[${id}\\]\\]`).test(l) && i > 0 && /^#=+$/.test(lines[i - 1]));
  return at > 0 ? at - 1 : -1;
}

// header, the "nothing unknown in a live rule" checks, write (kept when only the build time changed) and install
function finish(cfg, prep, lines, headLines, report, install) {
  const { ns, ggg, game, fx } = prep;
  const stamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const top = [
    '#===============================================================================================================',
    `# ${cfg.outputName.replace(/\.filter$/, '')}: NeverSink's PoE2 filter ${ns.version} (${ns.source || 'cached'}) at ${cfg.strictness}`,
    ...headLines.map((l) => l.replace('%BUILT%', `Built ${stamp}.`)),
    '# Made by ExileGuide tools/poe2-filter (skill: .claude/skills/poe2-filter). Do not edit by hand: rebuilt daily.',
  ];
  if (fx.removedNames + fx.renamedNames + fx.splitClasses) top.push(`# GGG patch fixes on NeverSink's part (filter-poe2/ggg): ${fx.removedNames} removed item names taken out, ${fx.renamedNames} renamed, ${fx.splitClasses} "Shields"-style split classes expanded, ${fx.rulesOff} emptied rules off.`);
  let text = [...top, ...lines].join('\r\n');
  // nothing the game no longer knows may be left in a live rule
  const live = text.split('\r\n').filter((l) => /^\s*(BaseType|Class)\b/.test(l));
  for (const l of live) {
    for (const [, n] of l.matchAll(/"([^"]+)"/g)) {
      if (/^\s*BaseType/.test(l) && ggg.removed.has(n)) throw new Error(`removed item "${n}" still in a live rule`);
      if (/^\s*Class/.test(l) && ggg.classSplits[n]) throw new Error(`old class "${n}" still in a live rule`);
    }
  }
  if (game.names) {
    const bad = unknownNames(live.join('\n'), game.names);
    if (bad.size) throw new Error(`not in the game data ${game.patch}, still in a live rule: ${[...bad].join(', ')}`);
  }
  const out = path.join(P.dir, cfg.outputName);
  // same filter apart from the build time: keep the old file (no daily commit when nothing changed)
  const noStamp = (t) => t.replace(/ Built \S+\./, '');
  const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : null;
  const changed = !old || noStamp(old) !== noStamp(text);
  if (changed) fs.writeFileSync(out, text); else text = old;
  fs.writeFileSync(report.file, report.text + '\n');
  if (!changed) console.log('filter unchanged since the last build');
  if (install) {
    const dir = poe2Folder();
    if (!dir) console.log('Path of Exile 2 folder not found (Documents\\My Games\\Path of Exile 2): not installed');
    else { fs.writeFileSync(path.join(dir, cfg.outputName), text); console.log(`installed: ${path.join(dir, cfg.outputName)}`); }
  }
  return { out, text };
}

function main() {
  const install = !process.argv.includes('--no-install');
  const cfg = readJson(P.config);
  if (!cfg) throw new Error(`missing ${P.config}`);
  const prep = prepare(cfg);
  const { data, ns, ggg, eligible, game, lines } = prep;
  const gamePatch = game.patch;
  const results = cfg.groups.map((g) => ({ g, ...ladder(g, eligible) }));
  for (const r of results) {
    if (!r.bands.length) throw new Error(`group ${r.g.id}: no verified bases (class "${r.g.class}"${r.g.tag ? `, tag ${r.g.tag}` : ''})`);
    // every name we write must be a verified base of that class (an unknown BaseType stops the game loading the filter)
    for (const b of [...r.bands.flatMap((x) => x.bases), ...r.provisional]) {
      if (!b.verified || b.class !== r.g.class || ggg.removed.has(b.name)) throw new Error(`unverified base ${b.name}`);
    }
  }
  let at = sectionStart(lines, '0600');
  if (at < 0) {
    at = lines.findIndex((l) => /^#?(Show|Hide|Minimal)\b/.test(l));
    console.log('WARNING: NeverSink [[0600]] section not found, highlights go above his first rule');
  }
  const cb = craft.craftBlock(eligible); // crafting starter bases first: they win over the ladders
  lines.splice(at, 0, ...cb.lines, ...renderBlock(cfg, results));
  const gold = cfg.vendorGold ? addGoldRules(lines) : { lines, rules: 0 }; // maps filter only (2026-12-15)
  const { out, text } = finish(cfg, prep, gold.lines, [
    ...(cb.cfg ? [`# + [[${craft.MARK}]] crafting starter bases (filter-poe2/craft-bases.json): ${cb.cfg.bases.map((b) => b.name).join(', ')}.`] : []),
    `# + [[${MARK}]] highlights: ${[...new Set([...cfg.groups, ...(cfg.classRules || [])].map((x) => x.class))].join(', ')}. %BUILT% Bases from poe2db (${(data.fetched || '').slice(0, 10)})${gamePatch ? `, stats from GGG's game data ${gamePatch}` : ''}.`,
    ...(gold.rules ? [`# + [[${GOLD}]] ${gold.rules} vendor-gold rules (filter-poe2/gold.json): small rares / jewellery the filter would hide, in their own amber look.`] : []),
  ], { file: P.highlights, text: renderReport(cfg, ns, results, gamePatch) + (gold.rules ? goldReport().join('\n') : '') }, install);
  if (gold.rules) console.log(`vendor gold: ${gold.rules} rules in front of ${gold.hides} hide rules`);

  const rules = (text.match(/^Show # SSS /gm) || []).length;
  console.log(`built ${path.relative(P.root, out)}: NeverSink ${ns.version} at ${cfg.strictness}, ${rules} highlight rules`);
  for (const r of results) {
    const end = r.bands[r.bands.length - 1];
    console.log(`  ${r.g.id.padEnd(18)} ${r.bands.length} bands, endgame: ${end.bases.map((b) => b.name).join(', ')}${r.provisional.length ? `; new, unranked: ${r.provisional.map((b) => b.name).join(', ')}` : ''}`);
  }
}

module.exports = { MARK, avg, metricFn, metricText, ladder, prepare, sectionStart, finish };

if (require.main === module) {
  try { main(); } catch (e) { console.error(`build FAILED: ${e.message}`); process.exit(1); }
}
