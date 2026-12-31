'use strict';
// The user's second PoE2 filter, for maps: SSS-PoE2-Maps.filter (asked 2026-12-14, level 65 and in maps).
//
//   node tools/poe2-filter/build-maps.js [--no-install]
//
// = NeverSink's newest PoE2 filter at filter-poe2/maps-config.json "strictness" (STRICT), except weapon and armour bases
// of every class (jewellery is left to NeverSink):
//   1. Best bases are shown (block [[SSS-MAPS]] in front of NeverSink's [[0600]] hiding rules), on an ItemLevel ladder
//      like the main filter, top 1 (ties included):
//        armour   per class and defence type (str = armour, dex = evasion, int = ES; hybrids combine their stats)
//        martial  per class, physical DPS of the base (damage x attack speed)
//        caster weapons / quivers have no base stats to rank: poe.ninja usage (see 2.); until that data exists,
//        NeverSink's top rare base tier (rr t1) for the class stands in.
//   2. Popular bases (filter-poe2/maps-usage.json, poe.ninja builds): worn by >= usage.minShare of characters, shown at
//      every item level; caster weapon bases used by >= usage.casterShare of the class's users count as best.
//   3. Pure evasion body armours and evasion/ES hybrid helmets, gloves, boots ("special") get the loud style.
//   3b. NeverSink's T1 rare bases ($type->rr $tier->t1_top / t1_other, item level 65+; cfg.neverSinkT1Rares, user
//      2026-12-16) are shown with his own rule and look, copied in front of the hide rules.
//   4. Every other Normal / Magic / Rare weapon or armour is hidden. Unidentified with UnidentifiedItemTier >= minUnidTier
//      shows only on the top 2 bases of each ladder at its item level (user, 2026-12-17; before that tier 4+ showed on
//      any base via NeverSink's [[0800]] rules), in the special look on build bases, else the "unid" look.
//   5. (user, 2026-12-16) Normal items: only the top base of each ladder (its endgame band), and like every untiered
//      item only from the T1 item level up (gate below). Build weapon classes (cfg.buildWeapons: daggers) also show every
//      base from minDropLevel up, in the special look. Untiered Normal / Magic / Rare (identified, or unidentified without a tier: UnidentifiedItemTier <= 1) below the item
//      level where every top mod tier can roll (cfg.t1ItemLevel) are hidden by a gate in front of [[SSS-CRAFT]] and
//      [[SSS-MAPS]]. Unidentified items with a tier (2-5) skip the gate. Vendor-gold pickups (gold.js) still apply.
//   6. (user, 2026-12-27) "only items worth picking up and ID'ing show" for weapons, armour and jewellery; no build looks:
//      special / buildWeapons empty, gate and crafting block off, so 3. and the build parts of 4. and 5. are dormant and
//      weapons / armour show unidentified tier 3+ rares on the best bases (offBuild) and tier 4+ on the top 2. Rings,
//      amulets and belts get the same treatment (cfg.jewellery, jewelleryBlock).
// NeverSink's rules above [[0600]] (exotic bases, exceptional quality / sockets, recombinator mods, rare decorators)
// stay as he has them: they are about the item, not its base.
const fs = require('fs');
const path = require('path');
const { P, readJson } = require('./common');
const { metricText, ladder, prepare, sectionStart, finish } = require('./build');
const { MARK: GOLD, addGoldRules, report: goldReport } = require('./gold');
const craft = require('./craft');

const MARK = 'SSS-MAPS';
const CONFIG = path.join(P.dir, 'maps-config.json');
const REPORT = path.join(P.dir, 'maps-bases.md');
const STAT_OF = { str: 'armour', dex: 'evasion', int: 'es' };
const DEF_TAG = /^((?:str|dex|int)(?:_(?:str|dex|int))*)_armour$/;

const q = (names) => names.map((n) => `"${n}"`).join(' ');
const defenceTag = (b) => ((b.detail && b.detail.tags) || []).find((t) => DEF_TAG.test(t)) || null;

function groups(cfg, eligible) {
  const out = [];
  for (const cls of cfg.armourClasses) {
    const tags = [...new Set(eligible.filter((b) => b.class === cls).map(defenceTag).filter(Boolean))].sort();
    for (const tag of tags) {
      const stats = DEF_TAG.exec(tag)[1].split('_').map((a) => STAT_OF[a]);
      out.push({ id: `${cls}|${tag}`, label: `${cls}: ${tag.replace(/_armour$/, '').replace(/_/g, '/')} (${stats.join(' + ')})`, class: cls, tag, metric: 'defence', stats, top: 1 });
    }
  }
  for (const cls of cfg.martialClasses) out.push({ id: cls, label: `${cls}: physical DPS`, class: cls, metric: 'physDps', top: 1 });
  return out;
}

// NeverSink's T1 rare base rules at this strictness (switched on if the strictness had them off), retitled for our block
function neverSinkT1Rules(lines, cfg) {
  const out = [];
  const ob = cfg.offBuild;
  for (let i = 0; i < lines.length; i++) {
    const m = /^#?Show # .*\$type->rr \$tier->(t1_\w+)/.exec(lines[i]);
    if (!m) continue;
    let j = i + 1;
    const body = [];
    while (j < lines.length && lines[j].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[j])) body.push(lines[j++].replace(/^#/, ''));
    // (user, 2026-12-20) like other off-build bases: only unidentified with a mod tier
    const tier = ob && ob.minUnidTier ? ['\tIdentified False', `\tUnidentifiedItemTier >= ${ob.minUnidTier}`] : [];
    out.push(`Show # ${MARK} NEVERSINK-T1 ${m[1]}${tier.length ? ` UNID-TIER-${ob.minUnidTier}+` : ''} (his rare base tier 1 rule and look)`, ...tier, ...body, '');
  }
  return out;
}

// (user, 2026-12-27: "plain whites of bases worth putting a perfect transmute and aug on are also fine to see") NeverSink's
// priced white crafting bases ([[0700]] $type->endgame->normalcraft->economy, re-tiered with the economy), copied in front
// of the hide rules. Only live rules with a BaseType: a tier the economy build emptied is commented out and must stay out.
function economyWhites(lines, cfg) {
  if (!cfg.economyWhites) return [];
  const out = [];
  let seen = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = /^(#?)Show # .*\$type->endgame->normalcraft->economy \$tier->(\w+)/.exec(lines[i]);
    if (!m) continue;
    seen++;
    const body = [];
    for (let j = i + 1; j < lines.length && lines[j].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[j]); j++) if (!/^\s*#/.test(lines[j])) body.push(lines[j]);
    if (m[1] || !body.some((l) => /^\s*BaseType\b.*"/.test(l)) || !body.some((l) => /^\s*Rarity Normal\s*$/.test(l))) continue;
    out.push(`Show # ${MARK} ECONOMY-WHITE ${m[2]} (NeverSink's priced white crafting bases, his rule and look)`, ...body, '');
  }
  if (!seen) throw new Error('economyWhites: NeverSink normalcraft->economy rules not found: his layout changed, check build-maps.js');
  return out;
}

// (user, 2026-12-27: "the filter hides every identified item I birthed from the breach tree, ensure it shows all ID'd items")
// Ground drops are unidentified, so an identified item was made (Genesis Tree) or dropped by the player: always shown.
// NeverSink's identified-top-mod rules above [[0600]] still come first with their louder look.
function identifiedRules(cfg, classes, rarities = ['Rare', 'Magic'], extra = []) {
  if (!cfg.showIdentified) return [];
  return rarities.flatMap((r) => [`Show # ${MARK}-IDENTIFIED ${r}`, '\tIdentified True', `\tRarity ${r}`, ...(classes ? [`\tClass == ${q(classes)}`] : []), ...extra,
    ...cfg.styles.identified[r].map((l) => `\t${l}`), '']);
}

// (user, 2026-12-27) mods that make an identified item worth a look on their own, in the look of NeverSink's identified-mod
// rules ($type->exoticmods): the caster / minion mods 1.0 renamed, the item types he has no rule for, and the Genesis Tree
// ring / belt mods. HasExplicitMod matches part of a name, so names are checked per item type (tools/genesis-research).
function topModRules(cfg, lines, classes) {
  const t = cfg.identifiedTopMods;
  if (!t) return [];
  const at = lines.findIndex((l) => /^#?Show # .*\$type->exoticmods\b/.test(l));
  if (at < 0) throw new Error('identifiedTopMods: NeverSink exoticmods rules not found: his layout changed, check build-maps.js');
  const look = [];
  for (let j = at + 1; j < lines.length && lines[j].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[j]); j++) if (/^\s*(Set|Play|Minimap)/.test(lines[j])) look.push(lines[j]);
  if (!look.length) throw new Error('identifiedTopMods: no look found on the NeverSink exoticmods rule');
  const out = [`# [[${MARK}-TOPMODS]] identified items with one mod that is worth something by itself. maps-config.json identifiedTopMods.`, ''];
  for (const g of t.groups) {
    const cls = g.classes.filter((c) => classes.includes(c)); // an unknown Class stops the game loading the filter
    if (!cls.length || !g.mods.length) continue;
    out.push(`Show # ${MARK}-TOPMODS ${g.id}`, '\tMirrored False', '\tCorrupted False', '\tIdentified True', '\tRarity Magic Rare',
      `\tClass == ${q(cls)}`, `\tHasExplicitMod >=1 ${q(g.mods)}`, ...look, '');
  }
  return out;
}

// (user, 2026-12-31: "highlight identified items from the tree that have 2 high value mods") pairs of mods whose cheapest
// listings are worth 2 divines or more together: single Genesis Tree mods almost never are. One rule per pair; a rule needs
// a mod of each list (several HasExplicitMod lines must all match); one list = a mod worth that much alone. In front of
// the single-mod rules. "Should appear like divines" (user): the look is copied from NeverSink's rule for Divine Orbs.
function modPairRules(cfg, lines, classes) {
  const t = cfg.identifiedPairs;
  if (!t) return [];
  const base = lines.findIndex((l) => /^\s*BaseType\b.*"Divine Orb"/.test(l));
  const look = [];
  for (let j = base + 1; base >= 0 && j < lines.length && lines[j].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[j]); j++) if (/^\s*(Set|Play|Minimap)/.test(lines[j])) look.push(lines[j]);
  if (!look.length) throw new Error('identifiedPairs: no look found on NeverSink\'s Divine Orb rule: his layout changed, check build-maps.js');
  const out = [`# [[${MARK}-PAIRS]] identified items with two mods that are worth ${t.minDivines}+ divines together. maps-config.json identifiedPairs.`, ''];
  for (const g of t.groups) {
    const cls = g.classes.filter((c) => classes.includes(c)); // an unknown Class stops the game loading the filter
    if (!cls.length) continue;
    for (const p of g.pairs) {
      if (!p.mods.length || p.mods.some((m) => !m.length)) throw new Error(`identifiedPairs: ${g.id} / ${p.id} has an empty list of mod names`);
      out.push(`Show # ${MARK}-PAIRS ${g.id}: ${p.id}`, '\tMirrored False', '\tCorrupted False', '\tIdentified True', '\tRarity Magic Rare',
        `\tClass == ${q(cls)}`, ...p.mods.map((m) => `\tHasExplicitMod >=1 ${q(m)}`), ...look, '');
    }
  }
  return out;
}

// (user, 2026-12-28: "my bags are still getting too full every map") gear that takes 6+ inventory cells needs a higher
// unidentified tier than small gear. Hide rules in front of the best-base rules; NeverSink's rules above [[0600]]
// (exceptional, exotic) and our identified rules come first.
function bulkyRules(cfg, gearClasses) {
  const b = cfg.bulky;
  if (!b) return [];
  const cls = b.classes.filter((c) => gearClasses.includes(c));
  const out = [`# [[${MARK}-BULKY]] gear of 6+ inventory cells: unidentified Rare tier ${b.rareMinUnidTier}+, Magic tier ${b.magicMinUnidTier}+ only. maps-config.json bulky.`, ''];
  for (const [r, min] of [['Rare', b.rareMinUnidTier], ['Magic', b.magicMinUnidTier]]) {
    out.push(`Hide # ${MARK}-BULKY ${r}, unidentified below tier ${min}`, '\tIdentified False', `\tUnidentifiedItemTier < ${min}`, `\tRarity ${r}`,
      `\tClass == ${q(cls)}`, ...cfg.styles.hidden.map((l) => `\t${l}`), '');
  }
  return out;
}

// (user, 2026-12-28) item types few characters wear (poe.ninja builds page) need a higher unidentified tier, or are hidden.
// A rule covers whole classes, or with defenceTag only the bases of that defence type. minUnidTier null = every tier hidden.
function itemUsageRules(cfg, gearClasses, eligible, removed) {
  const u = cfg.itemUsage;
  if (!u) return [];
  const out = [`# [[${MARK}-USAGE]] item types few characters wear (${u.source}). maps-config.json itemUsage.`, ''];
  for (const x of u.rules) {
    const cls = x.classes.filter((c) => gearClasses.includes(c));
    if (!cls.length) continue;
    let base = [];
    if (x.defenceTag) {
      const names = [...new Set(eligible.filter((b) => b.verified && !removed.has(b.name) && cls.includes(b.class) && defenceTag(b) === x.defenceTag).map((b) => b.name))].sort();
      if (!names.length) throw new Error(`itemUsage: no verified ${x.defenceTag} bases`);
      base = [`\tBaseType == ${q(names)}`];
    }
    for (const [r, min] of [['Rare', x.rareMinUnidTier], ['Magic', x.magicMinUnidTier]]) {
      out.push(`Hide # ${MARK}-USAGE ${x.label}: ${r}, ${min ? `unidentified below tier ${min}` : 'unidentified'}`, '\tIdentified False',
        ...(min ? [`\tUnidentifiedItemTier < ${min}`] : []), `\tRarity ${r}`, `\tClass == ${q(cls)}`, ...base, ...cfg.styles.hidden.map((l) => `\t${l}`), '');
    }
  }
  return out;
}

// identified uniques: in front of every live Hide rule on uniques (NeverSink's lowest tier), narrowed to that rule's bases
function showIdentifiedUniques(lines, cfg) {
  if (!cfg.showIdentified) return;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!/^Hide # .*\$type->uniques\b/.test(lines[i])) continue;
    const conds = [];
    for (let j = i + 1; j < lines.length && lines[j].trim() !== ''; j++) if (/^\s*(BaseType|Class|ItemLevel|AreaLevel)\b/.test(lines[j])) conds.push(lines[j]);
    lines.splice(i, 0, ...identifiedRules(cfg, null, ['Unique'], conds));
  }
}

// item level at which every top mod tier can roll, per class (cfg.t1ItemLevel)
const t1Level = (cfg, cls) => (cfg.t1ItemLevel.classes || {})[cls] || cfg.t1ItemLevel.default;

// (user, 2026-12-16) hide untiered Magic / Rare weapons and armour that cannot roll every T1 mod yet. Goes in front of
// [[SSS-CRAFT]] and [[SSS-MAPS]]; NeverSink's rules above [[0600]] (exotic bases, exceptional quality / sockets,
// identified top mods, twice corrupted) are about the item and still come first.
function t1Gate(cfg, gearClasses) {
  if (!cfg.t1ItemLevel) return [];
  // unidentified items up to this tier count as untiered (1 = no tier shown; user 2026-12-17: tier 2 too)
  const unidMax = cfg.t1ItemLevel.unidTierMax || 1;
  const byLevel = {};
  for (const c of gearClasses) (byLevel[t1Level(cfg, c)] = byLevel[t1Level(cfg, c)] || []).push(c);
  const out = [
    '#===============================================================================================================',
    `# [[${MARK}-T1GATE]] Untiered Normal / Magic / Rare weapons and armour (Normal, identified, or unidentified tier <= ${unidMax}) below the item`,
    `#   level where every top mod tier can roll are hidden. Unidentified tier ${unidMax + 1}+ is not. maps-config.json t1ItemLevel.`,
    '#===============================================================================================================',
    '',
  ];
  for (const [lvl, classes] of Object.entries(byLevel)) {
    for (const [title, conds, rar] of [['Normal', [], 'Normal'], ['identified', ['Identified True'], 'Magic Rare'], [`unidentified, tier ${unidMax} or lower`, ['Identified False', `UnidentifiedItemTier <= ${unidMax}`], 'Magic Rare']]) {
      out.push(`Hide # ${MARK} T1GATE ${title}, item level below ${lvl}`, ...conds.map((c) => `\t${c}`), `\tRarity ${rar}`,
        `\tItemLevel < ${lvl}`, `\tClass == ${q(classes)}`, ...cfg.styles.hidden.map((l) => `\t${l}`), '');
    }
  }
  return out;
}

// (user, 2026-12-27) rings, amulets, belts: only unidentified with a good mod tier. Hide rules in front of NeverSink's
// [[0600]]; what passes them gets his [[0800]] unidentified-tier look, Normal ones only his [[0700]] economy bases.
function jewelleryBlock(cfg, lines) {
  const j = cfg.jewellery;
  if (!j) return [];
  const re = new RegExp(j.anyTierRule);
  const at = lines.findIndex((l) => /^#?Show\b/.test(l) && re.test(l));
  if (at < 0) throw new Error(`jewellery: no NeverSink rule matches ${j.anyTierRule} (his layout changed?)`);
  const body = [];
  for (let k = at + 1; k < lines.length && lines[k].trim() !== '' && !/^#?(Show|Hide|Minimal)\b/.test(lines[k]); k++) body.push(lines[k].replace(/^#/, ''));
  if (!body.some((l) => /^\s*Rarity Rare\b/.test(l)) || !body.some((l) => /^\s*BaseType\b/.test(l))) throw new Error('jewellery: anyTierRule is not a rare base rule any more');
  const hide = (title, conds) => [`Hide # ${MARK}-JEWELLERY ${title}`, ...conds.map((c) => `\t${c}`), `\tClass == ${q(j.classes)}`, ...cfg.styles.hidden.map((l) => `\t${l}`), ''];
  return [
    '#===============================================================================================================',
    `# [[${MARK}-JEWELLERY]] ${j.classes.join(', ')}: only unidentified Rare tier ${j.rareMinUnidTier}+ / Magic tier ${j.magicMinUnidTier}+, and Rares of any tier on`,
    "#   NeverSink's best bases at the item level where every top mod can roll. maps-config.json jewellery.",
    '#===============================================================================================================',
    '',
    `Show # ${MARK}-JEWELLERY Rare, unidentified below tier ${j.rareMinUnidTier}, NeverSink's best bases (his rule and look)`,
    '\tIdentified False', `\tUnidentifiedItemTier < ${j.rareMinUnidTier}`, ...body, '',
    ...(cfg.showIdentified ? [] : hide('identified Magic / Rare', ['Identified True', 'Rarity Magic Rare'])),
    ...hide(`Rare, unidentified below tier ${j.rareMinUnidTier}`, ['Identified False', `UnidentifiedItemTier < ${j.rareMinUnidTier}`, 'Rarity Rare']),
    ...hide(`Magic, unidentified below tier ${j.magicMinUnidTier}`, ['Identified False', `UnidentifiedItemTier < ${j.magicMinUnidTier}`, 'Rarity Magic']),
  ];
}

const isSpecial = (cfg, b) => cfg.special.some((s) => s.class === b.class && (!s.tag || defenceTag(b) === s.tag));

// NeverSink's top rare base tier ($type->rr $tier->t1_top), switched on or not at this strictness
function neverSinkTop(soft) {
  const lines = soft.split(/\r?\n/);
  const i = lines.findIndex((l) => /^#?Show # .*\$type->rr \$tier->t1_top\b/.test(l));
  if (i < 0) return new Set();
  const bt = lines.slice(i + 1, i + 12).find((l) => /^#?\s*BaseType\b/.test(l)) || '';
  return new Set([...bt.matchAll(/"([^"]+)"/g)].map((m) => m[1]));
}

// popular bases from poe.ninja (maps-usage.json): { league, fetched, characters, classes: { <Class>: { users, bases: { <name>: n } } } }
function popular(cfg, usage, eligible) {
  const byName = new Map(eligible.map((b) => [b.class + '|' + b.name, b]));
  const pop = [], caster = [];
  if (!usage) return { pop, caster };
  for (const [cls, c] of Object.entries(usage.classes || {})) {
    for (const [name, n] of Object.entries(c.bases || {})) {
      const b = byName.get(cls + '|' + name);
      if (!b) continue; // unique-only, removed or unverified names never go into the filter
      if (n / usage.characters >= cfg.usage.minShare) pop.push({ b, share: n / usage.characters });
      else if (cfg.casterClasses.includes(cls) && c.users && n / c.users >= cfg.usage.casterShare) caster.push({ b, share: n / c.users });
    }
  }
  return { pop, caster };
}

function rule(cfg, title, conds, rarity, style) {
  return [`Show # ${MARK} ${title} ${rarity}`, ...conds.map((c) => `\t${c}`), `\tRarity ${rarity}`,
    `\tSetTextColor ${cfg.rarityTextColor[rarity]}`, ...style.map((l) => `\t${l}`), ''];
}

// one rule per rarity for a list of bases of one class, split into special / normal look
function showRules(cfg, title, cls, bases, extra = [], rarities = cfg.rarities) {
  const out = [];
  for (const [kind, list] of [['special', bases.filter((b) => isSpecial(cfg, b))], ['best', bases.filter((b) => !isSpecial(cfg, b))]]) {
    if (!list.length) continue;
    const names = [...new Set(list.map((b) => b.name))].sort();
    const ob = kind === 'best' && cfg.offBuild; // (user, 2026-12-20) "hide normals, magics and rares which won't sell or aren't worth crafting on"
    for (const r of rarities) {
      if (ob && !ob.rarities.includes(r)) continue;
      const tier = ob && r !== 'Normal' && ob.minUnidTier ? ['Identified False', `UnidentifiedItemTier >= ${ob.minUnidTier}`] : [];
      out.push(...rule(cfg, `${title}${kind === 'special' ? ' SPECIAL' : ''}${tier.length ? ` UNID-TIER-${ob.minUnidTier}+` : ''}`, [...tier, ...extra, `Class == "${cls}"`, `BaseType == ${q(names)}`], r, cfg.styles[kind][r]));
    }
  }
  return out;
}

// (user, 2026-12-20: "I want to see less skill and support gems") cfg.gems: in maps, uncut skill / support gems below a
// gem level are hidden (poe.ninja: below level 19 skill gems and every support gem level are worth under 1 chaos), and
// the support gems left are shown without sound. Uncut spirit gems, lineage and corrupted gems stay NeverSink's.
function gemBlock(cfg) {
  const g = cfg.gems;
  if (!g) return [];
  const out = [
    '#===============================================================================================================',
    `# [[${MARK}-GEMS]] Uncut gems in maps (area level ${g.areaLevel}+): skill gems below level ${g.skillMinLevel} and support gems below level`,
    `#   ${g.supportMinLevel} hidden; support gems from level ${g.supportMinLevel} without sound. maps-config.json gems.`,
    '#===============================================================================================================',
    '',
  ];
  for (const [kind, min] of [['Skill', g.skillMinLevel], ['Support', g.supportMinLevel]]) {
    out.push(`Hide # ${MARK}-GEMS Uncut ${kind} Gem below level ${min}`, `\tGemLevel < ${min}`, `\tBaseType == "Uncut ${kind} Gem"`,
      `\tAreaLevel >= ${g.areaLevel}`, ...cfg.styles.hidden.map((l) => `\t${l}`), '');
  }
  if (g.supportStyle) out.push(`Show # ${MARK}-GEMS Uncut Support Gem level ${g.supportMinLevel}+, quiet`, `\tGemLevel >= ${g.supportMinLevel}`,
    '\tBaseType == "Uncut Support Gem"', `\tAreaLevel >= ${g.areaLevel}`, ...g.supportStyle.map((l) => `\t${l}`), '');
  return out;
}

function main() {
  const install = !process.argv.includes('--no-install');
  const cfg = readJson(CONFIG);
  if (!cfg) throw new Error(`missing ${CONFIG}`);
  const prep = prepare(cfg);
  const { data, ns, ggg, eligible, game, soft, lines } = prep;
  // classes with no verified (droppable) base are left out (1.0: Claws are in the game files but not in GGG's trade data)
  const all = [...cfg.armourClasses, ...cfg.martialClasses, ...cfg.casterClasses, ...cfg.usageOnlyClasses];
  const gearClasses = all.filter((c) => eligible.some((b) => b.class === c));
  const absent = all.filter((c) => !gearClasses.includes(c));
  if (absent.length) console.log(`no droppable bases (left out): ${absent.join(', ')}`);

  // 1. stat ladders
  const results = groups(cfg, eligible).map((g) => ({ g, ...ladder(g, eligible) })).filter((r) => r.bands.length || r.provisional.length);
  for (const cls of [...cfg.armourClasses, ...cfg.martialClasses].filter((c) => gearClasses.includes(c))) {
    if (!results.some((r) => r.g.class === cls)) throw new Error(`${cls}: no verified bases with stats (poe2db / game data changed?)`);
  }
  // 2. usage, or NeverSink's top tier as the stand-in for classes without base stats
  const usageFile = path.join(P.dir, cfg.usage.file);
  const usage = readJson(usageFile, null);
  const { pop, caster } = popular(cfg, usage, eligible);
  const top = neverSinkTop(soft);
  const standIn = {};
  for (const cls of [...cfg.casterClasses, ...cfg.usageOnlyClasses].filter((c) => gearClasses.includes(c))) {
    if (usage && usage.classes && usage.classes[cls]) continue;
    standIn[cls] = eligible.filter((b) => b.class === cls && top.has(b.name));
  }

  // every name we write must be a verified base of its class (an unknown BaseType stops the game loading the filter)
  const written = [...results.flatMap((r) => [...r.bands.flatMap((x) => x.bases), ...r.provisional]), ...pop.map((x) => x.b), ...caster.map((x) => x.b), ...Object.values(standIn).flat()];
  for (const b of written) if (!b.verified || ggg.removed.has(b.name) || !gearClasses.includes(b.class)) throw new Error(`unverified base ${b.class} ${b.name}`);

  const block = [
    '#===============================================================================================================',
    `# [[${MARK}]] Best weapon / armour bases of every class; every other Normal/Magic/Rare weapon or armour is hidden`,
    `#   (unidentified tier >= ${cfg.minUnidTier}: top 2 bases per class / defence type). Generated by ExileGuide tools/poe2-filter/build-maps.js from filter-poe2/maps-config.json;`,
    '#   which bases and why: filter-poe2/maps-bases.md.',
    '#===============================================================================================================',
    '',
  ];
  // unidentified tier >= minUnidTier: only the top 2 bases of each class / defence type on the item level ladder
  // (user, 2026-12-17: "t4 and 5 shouldn't show on any base, only the top 2 of each offence/defence class").
  // Build bases keep the special look, the rest get the unid look.
  block.push(`# unidentified tier ${cfg.minUnidTier}+: top 2 bases of each class / defence type by item level`);
  for (const { g, bands } of groups(cfg, eligible).map((g) => ({ g, ...ladder({ ...g, top: 2 }, eligible) }))) {
    for (const band of bands) {
      const list = band.best.concat(band.second);
      for (const b of list) if (!b.verified || ggg.removed.has(b.name)) throw new Error(`unverified base ${b.class} ${b.name}`);
      const il = [`ItemLevel >= ${band.from}`, ...(band.to ? [`ItemLevel <= ${band.to}`] : [])];
      for (const [kind, part] of [['special', list.filter((b) => isSpecial(cfg, b))], ['unid', list.filter((b) => !isSpecial(cfg, b))]]) {
        if (!part.length) continue;
        const names = [...new Set(part.map((b) => b.name))].sort();
        for (const r of ['Rare', 'Magic']) block.push(...rule(cfg, `${g.id} UNID-TIER-${cfg.minUnidTier}+ IL${band.from}${band.to ? '-' + band.to : '+'} TOP2${kind === 'special' ? ' SPECIAL' : ''}`,
          ['Identified False', `UnidentifiedItemTier >= ${cfg.minUnidTier}`, ...il, `Class == "${g.class}"`, `BaseType == ${q(names)}`], r, cfg.styles[kind][r]));
      }
    }
  }
  for (const { g, bands, provisional } of results) {
    block.push(`# ${g.label}`);
    if (provisional.length) block.push(...showRules(cfg, `${g.id} NEW-UNRANKED`, g.class, provisional));
    // Magic / Rare on the item level ladder (untiered ones below the T1 item level never get here: gate)
    const mr = cfg.rarities.filter((r) => r !== 'Normal');
    for (const band of bands) {
      block.push(...showRules(cfg, `${g.id} IL${band.from}${band.to ? '-' + band.to : '+'} BEST`, g.class,
        band.best.concat(band.second), [`ItemLevel >= ${band.from}`, ...(band.to ? [`ItemLevel <= ${band.to}`] : [])], mr));
    }
    // Normal: only the top base of the class / defence type (user, 2026-12-16), at any item level
    const end = bands[bands.length - 1];
    if (end && cfg.rarities.includes('Normal')) block.push(...showRules(cfg, `${g.id} TOP`, g.class, end.best.concat(end.second), [], ['Normal']));
  }
  // build weapon classes (user, 2026-12-16: "there should be more daggers"): every base from minDropLevel up
  const build = (cfg.buildWeapons || []).map((w) => ({ ...w, bases: eligible.filter((b) => b.class === w.class && (b.detail && b.detail.dropLevel || b.reqLevel) >= w.minDropLevel) }));
  for (const w of build) {
    if (!w.bases.length) throw new Error(`buildWeapons: no verified ${w.class} from drop level ${w.minDropLevel}`);
    for (const b of w.bases) if (!b.verified || ggg.removed.has(b.name)) throw new Error(`unverified base ${b.class} ${b.name}`);
    block.push(`# ${w.class}: the build's weapon class, every base from drop level ${w.minDropLevel}`, ...showRules(cfg, `${w.class} BUILD`, w.class, w.bases));
  }
  const byClass = (list) => list.reduce((m, x) => ((m[x.b.class] = m[x.b.class] || []).push(x.b), m), {});
  for (const [cls, list] of Object.entries(byClass(caster))) block.push(`# ${cls}: used by >= ${cfg.usage.casterShare * 100}% of its users (poe.ninja)`, ...showRules(cfg, `${cls} CASTER-USAGE`, cls, list));
  for (const [cls, list] of Object.entries(standIn)) if (list.length) block.push(`# ${cls}: NeverSink's top rare base tier (stand-in until poe.ninja usage data)`, ...showRules(cfg, `${cls} NEVERSINK-TOP`, cls, list));
  for (const [cls, list] of Object.entries(byClass(pop))) block.push(`# ${cls}: worn by >= ${cfg.usage.minShare * 100}% of characters (poe.ninja)`, ...showRules(cfg, `${cls} POPULAR`, cls, list));

  // NeverSink's T1 rare bases, before the hide rules (user, 2026-12-16)
  const t1 = cfg.neverSinkT1Rares ? neverSinkT1Rules(lines, cfg) : [];
  if (cfg.neverSinkT1Rares && !t1.length) throw new Error('NeverSink rare tier 1 rules ($type->rr $tier->t1_*) not found: his layout changed, check build-maps.js');
  if (t1.length) block.push("# NeverSink's tier 1 rare bases (his rules and look)", ...t1);

  const whites = economyWhites(lines, cfg);
  if (whites.length) block.push("# white bases worth crafting on: NeverSink's economy crafting bases (his rules and look)", ...whites);

  // hide the rest (since 2026-12-17 unidentified tier >= minUnidTier too: no pass-through to NeverSink's [[0800]])
  const cl = `Class == ${q(gearClasses)}`;
  const hide = (title, conds) => [`Hide # ${MARK} HIDE ${title}`, ...conds.map((c) => `\t${c}`), `\t${cl}`, ...cfg.styles.hidden.map((l) => `\t${l}`), ''];
  block.push('# everything else', ...hide('other Normal bases', ['Rarity Normal']),
    ...(cfg.showIdentified ? [] : hide('other identified Magic/Rare bases', ['Identified True', 'Rarity Magic Rare'])),
    ...hide('other unidentified Magic/Rare bases, any tier', ['Identified False', 'Rarity Magic Rare']));

  const at600 = sectionStart(lines, '0600');
  if (at600 < 0) throw new Error('NeverSink [[0600]] section not found: his layout changed, check build-maps.js');
  const cb = craft.craftBlock(eligible); // crafting starter bases first: they win over the best-base rules and the hide rules
  // flasks and charms: in front of his first normal / magic hide layer, so the ones he highlights keep his look
  if (cfg.showIdentified) {
    const at1200 = sectionStart(lines, '1200');
    if (at1200 < at600) throw new Error('NeverSink [[1200]] section not found after [[0600]]: his layout changed, check build-maps.js');
    lines.splice(at1200, 0, ...identifiedRules(cfg, ['Charms', 'Life Flasks', 'Mana Flasks'], ['Magic']));
    showIdentifiedUniques(lines, cfg);
  }
  const wearable = [...gearClasses, ...((cfg.jewellery || {}).classes || [])];
  const identified = identifiedRules(cfg, wearable);
  if (identified.length) identified.unshift(`# [[${MARK}-IDENTIFIED]] identified weapons, armour and jewellery always show (Genesis Tree births). maps-config.json showIdentified.`, '');
  lines.splice(at600, 0, ...modPairRules(cfg, lines, wearable), ...topModRules(cfg, lines, wearable), ...identified, ...itemUsageRules(cfg, gearClasses, eligible, ggg.removed), ...bulkyRules(cfg, gearClasses), ...t1Gate(cfg, gearClasses), ...cb.lines, ...block, ...jewelleryBlock(cfg, lines));

  const gems = gemBlock(cfg);
  if (gems.length) {
    const at2200 = sectionStart(lines, '2200');
    if (at2200 < 0) throw new Error('NeverSink [[2200]] gems section not found: his layout changed, check build-maps.js');
    lines.splice(at2200, 0, ...gems);
  }

  const gold = cfg.vendorGold ? addGoldRules(lines) : { lines, rules: 0 };
  const report = renderReport(cfg, ns, results, { pop, caster, standIn, usage, usageFile, build }, game.patch) + (gold.rules ? goldReport().join('\n') : '');
  const { out, text } = finish(cfg, prep, gold.lines, [
    ...(cb.cfg ? [`# + [[${craft.MARK}]] crafting starter bases (filter-poe2/craft-bases.json): ${cb.cfg.bases.map((b) => b.name).join(', ')}.`] : []),
    `# + [[${MARK}]] best weapon / armour bases of every class (unidentified tier ${cfg.minUnidTier}+: top 2), the rest hidden. %BUILT%`,
    `#   Bases from poe2db (${(data.fetched || '').slice(0, 10)})${game.patch ? `, stats from GGG's game data ${game.patch}` : ''}; usage: ${usage ? `poe.ninja ${usage.league} ${String(usage.fetched).slice(0, 10)}, ${usage.characters} characters` : 'none yet'}.`,
    ...(gold.rules ? [`# + [[${GOLD}]] ${gold.rules} vendor-gold rules (filter-poe2/gold.json): jewels the filter would hide, in their own amber look.`] : []),
  ], { file: REPORT, text: report }, install);
  if (gold.rules) console.log(`vendor gold: ${gold.rules} rules in front of ${gold.hides} hide rules`);

  console.log(`built ${path.relative(P.root, out)}: NeverSink ${ns.version} at ${cfg.strictness}, ${(text.match(new RegExp(`^Show # ${MARK} `, 'gm')) || []).length} show rules, ${results.length} ladders`);
  for (const r of results) {
    const end = r.bands[r.bands.length - 1];
    if (end) console.log(`  ${r.g.id.padEnd(34)} endgame: ${end.bases.map((b) => b.name).join(', ')}`);
  }
  for (const [cls, list] of Object.entries(standIn)) console.log(`  ${cls.padEnd(34)} stand-in (NeverSink top tier): ${list.map((b) => b.name).join(', ') || 'none'}`);
  if (!usage) console.log(`  no poe.ninja usage data (${path.relative(P.root, usageFile)}): popular-base rule off`);
}

function renderReport(cfg, ns, results, u, patch) {
  const L = [
    '# PoE2 maps filter: which weapon / armour bases are shown',
    '',
    `\`${cfg.outputName}\`, built by \`tools/poe2-filter/build-maps.js\`: NeverSink ${ns.version} (${ns.source}) at ${cfg.strictness}, except weapon and armour bases.`,
    `Every other Normal / Magic / Rare weapon or armour is hidden. Unidentified tier ${cfg.minUnidTier}+ shows only on the top 2 bases of each table below at that item level. ${cfg.jewellery ? '' : ' Jewellery follows NeverSink.'}`,
    ...(cfg.offBuild ? [`Only ${cfg.offBuild.rarities.join(' / ')}, unidentified tier ${cfg.offBuild.minUnidTier}+${cfg.special.length ? ' (except bases with the special look)' : ''}; NeverSink's exceptional (quality / sockets), exotic, identified-top-mod and twice-corrupted items always show.`] : []),
    ...(cfg.showIdentified ? ['Identified items always show (weapons, armour, jewellery, charms, flasks, uniques): they come from the Genesis Tree, not from the ground.'] : []),
    ...(cfg.identifiedTopMods ? ['Identified items with one valuable mod get NeverSink\'s loud identified-mod look: his list plus `identifiedTopMods` in maps-config.json.'] : []),
    ...(cfg.identifiedPairs ? [`Identified items with two mods worth ${cfg.identifiedPairs.minDivines}+ divines together look like Divine Orbs: ${cfg.identifiedPairs.groups.flatMap((g) => g.pairs.map((p) => `${g.id}: ${p.id}`)).join('; ')}.`] : []),
    ...(cfg.bulky ? [`Gear of 6+ inventory cells (${cfg.bulky.classes.join(', ')}): Rare only from unidentified tier ${cfg.bulky.rareMinUnidTier}, Magic from tier ${cfg.bulky.magicMinUnidTier}.`] : []),
    ...(cfg.economyWhites ? ['Normal weapons and armour: only NeverSink\'s priced crafting bases (`$type->endgame->normalcraft->economy`) at the item level he lists them for.'] : []),
    ...(cfg.jewellery ? [`${cfg.jewellery.classes.join(', ')}: unidentified Rare tier ${cfg.jewellery.rareMinUnidTier}+ or Magic tier ${cfg.jewellery.magicMinUnidTier}+; Rares of any tier on NeverSink's best bases at item level 82+; Normal only on his economy crafting bases.`] : []),
    `Stats: GGG's game data ${patch || '?'}. Special look: ${cfg.special.map((s) => `${s.class} ${s.tag || ''}`.trim()).join(', ') || 'none'}.`,
    ...(cfg.neverSinkT1Rares ? ['Also shown: rares on NeverSink\'s tier 1 rare bases (item level 65+, same unidentified tier), with his own rule and look (his `$type->rr $tier->t1_top` / `t1_other` list).'] : []),
    ...(cfg.offBuild && !cfg.special.length && !cfg.offBuild.rarities.includes('Normal') ? [] : ['Normal items: only the top base of each table below (its last row).']),
    ...(u.build || []).map((w) => `${w.class} (the build's weapon): every base from drop level ${w.minDropLevel}, in the special look: ${w.bases.map((b) => b.name).join(', ')}.`),
    ...(cfg.t1ItemLevel ? [`Untiered Normal / Magic / Rare (Normal, identified, or unidentified tier ${cfg.t1ItemLevel.unidTierMax || 1} or lower) are hidden below the item level where every top mod tier can roll: ${cfg.t1ItemLevel.default}${Object.entries(cfg.t1ItemLevel.classes || {}).map(([c, l]) => `, ${c} ${l}`).join('')}. This also covers the crafting bases and NeverSink's tier 1 rares. Unidentified tier ${(cfg.t1ItemLevel.unidTierMax || 1) + 1}+ keeps the item level ladder below.`] : []),
    '',
    '## Popular bases (poe.ninja)',
    '',
  ];
  if (!u.usage) L.push(`No usage data yet (\`filter-poe2/${cfg.usage.file}\` missing): the ${cfg.usage.minShare * 100}% popular-base rule and the ${cfg.usage.casterShare * 100}% caster rule are off.`, '');
  else {
    L.push(`poe.ninja ${u.usage.league}, ${u.usage.characters} characters (${String(u.usage.fetched).slice(0, 10)}).`, '');
    for (const { b, share } of u.pop) L.push(`- ${b.class}: ${b.name} (${(share * 100).toFixed(1)}% of characters)`);
    for (const { b, share } of u.caster) L.push(`- ${b.class}: ${b.name} (${(share * 100).toFixed(1)}% of its users)`);
    L.push('');
  }
  const stand = Object.entries(u.standIn);
  if (stand.length) {
    L.push('## Stand-ins until there is usage data', '', 'NeverSink\'s top rare base tier for classes without base stats, shown at every item level:', '');
    for (const [cls, list] of stand) L.push(`- ${cls}: ${list.map((b) => b.name).join(', ') || '(none: every base hidden)'}`);
    L.push('');
  }
  L.push('## Best base stats by item level', '', 'Top base an item of that level can be (base drop level <= item level), ties included.', '');
  for (const { g, bands } of results) {
    L.push(`### ${g.label}${cfg.special.some((s) => s.class === g.class && (!s.tag || s.tag === g.tag)) ? ' (special look)' : ''}`, '', '| Item level | Best |', '|---|---|');
    for (const b of bands) L.push(`| ${b.from}${b.to ? '-' + b.to : '+'} | ${b.bases.map((x) => `${x.name} (L${x.reqLevel}, ${metricText(g, x)})`).join(', ')} |`);
    L.push('');
  }
  return L.join('\n');
}

try { main(); } catch (e) { console.error(`build-maps FAILED: ${e.message}`); process.exit(1); }
