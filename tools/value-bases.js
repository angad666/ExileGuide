'use strict';
// "Bases worth selling as is" (user, 15 Nov 2026: no more crafting, only pick up bases worth more than 2c; the floor is 10c since 17 Nov 2026).
// Prices: poe.ninja's base-type page (white items at item level 82-86, plain and per influence; item level is ignored),
// fetched by tools/build-filter.js on every build and cached in filter/base-prices.json for offline builds.
// Generates the rules that replace the "#%VALUE_BASES%" line of the block, in this order:
//   Show  magic/rare items at a high Unidentified Item Tier on a NeverSink rank 1 base worth MIN+ (rare Tier 4+: rank 1-2)
//   Show  white, magic and rare items on NeverSink rank 1 bases worth MIN+ (HIGH+: big, sound, beam), per
//         influence, at any item level; rarity doesn't matter, a Scouring Orb makes any of them a white base
//   Hide  every other white/magic and unidentified rare armour, weapon and jewellery item in maps
const fs = require('fs');

// chaos: the floor for every item, white, magic and rare (user, 17 Nov 2026: "keep the floor at 10c", then "it
// should apply to all items not just rares"; was "more than 2c" since 15 Nov). With MIN = HIGH every shown base
// gets the big 10c+ look; a lower MIN brings back the grey "over MIN" tier.
const MIN = 10;
const MIN_LISTINGS = 10; // a poe.ninja price needs this many listings to count at all
const HIGH = 10; // chaos: shown big with sound and beam
const TOP_ILVL = 86; // poe.ninja's top item-level group (86 and above): shown in gold
// How the two Hide rules look while Alt is held: NeverSink's hide layers (small, no border, clear background),
// so hidden gear reads as junk instead of showing at full size (user, 20 Nov 2026).
const HIDDEN_LOOK = ['\tSetFontSize 18', '\tSetBorderColor 0 0 0 0', '\tSetBackgroundColor 20 20 0 0', '\tDisableDropSound True'];
const INFLUENCES = ['Shaper', 'Elder', 'Crusader', 'Hunter', 'Redeemer', 'Warlord'];

// Gear the Hide rule covers (white/magic only). Jewels, flasks, tinctures, maps, uniques etc. are left alone.
const GEAR_CLASSES = [
  'Body Armours', 'Helmets', 'Gloves', 'Boots', 'Shields', 'Quivers', 'Amulets', 'Rings', 'Belts',
  'One Hand Axes', 'Two Hand Axes', 'One Hand Maces', 'Two Hand Maces', 'One Hand Swords', 'Two Hand Swords',
  'Thrusting One Hand Swords', 'Claws', 'Daggers', 'Rune Daggers', 'Sceptres', 'Staves', 'Warstaves', 'Wands', 'Bows',
];

const URL = (league) =>
  `https://poe.ninja/poe1/api/economy/stash/current/item/overview?league=${encodeURIComponent(league)}&type=BaseType`;

async function fetchPrices(league, cacheFile) {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 20000);
    const res = await fetch(URL(league), { signal: ctl.signal, headers: { 'User-Agent': 'ExileGuide-filter-builder' } });
    clearTimeout(t);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const lines = (data.lines || []).map((l) => ({
      name: l.name, ilvl: l.levelRequired, variant: l.variant || null, type: l.itemType,
      chaos: l.chaosValue, listings: l.listingCount,
    }));
    if (lines.length < 500) throw new Error(`only ${lines.length} prices (league name wrong?)`);
    const out = { league, fetched: new Date().toISOString(), source: URL(league), lines };
    fs.writeFileSync(cacheFile, JSON.stringify(out));
    return { ...out, fresh: true };
  } catch (e) {
    try {
      const cached = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
      return { ...cached, fresh: false, error: e.message };
    } catch {
      return { lines: null, error: e.message };
    }
  }
}

// "Enough trade volume to assure the price" (user, 15 Nov 2026): a price with fewer than MIN_LISTINGS listings is
// no price at all (thin markets, one hopeful listing). Both bars (MIN, HIGH) are "this much or more".
const solid = (p) => p.listings >= MIN_LISTINGS;
const worth = (p, min) => p.chaos >= min;
const trusted = (p, min) => solid(p) && worth(p, min);

// Item level is ignored (user, 15 Nov 2026: "only keep the bases"): poe.ninja prices each base at item level 82-86,
// and the base's price is the one of its busiest item level (most listings), i.e. what the base usually sells for.
// The rules then show the base at every item level.
function basePrice(prices) {
  const sure = prices.filter(solid).sort((a, b) => b.listings - a.listings);
  return sure[0] || null;
}

const q = (names) => names.map((n) => `"${n.replace(/"/g, '')}"`).join(' ');

function buildRules(priceData, opts = {}) {
  // Both checks must pass (user, 15 Nov 2026): poe.ninja's price AND NeverSink's base rank (his tiered-gear rules
  // in the base filter). poe.ninja alone lets through thin, high-variance markets (Woodful Staff, Legion Gloves,
  // Terror Claw, Alder Spiked Shield showed as 2c+ bases).
  // Rank 1 only, for white, magic and rare items alike ("only the best bases as labelled by him", same day).
  const ranks = opts.ranks || { best: new Set() };
  const best = ranks.best || new Set();
  const bestBase = (name) => !best.size || best.has(name);
  const groups = new Map(); // "variant|name" -> prices
  for (const p of priceData.lines) {
    if (p.variant && !INFLUENCES.includes(p.variant)) continue; // multi-influence oddities
    if (!p.name || !/^[A-Za-z' -]+$/.test(p.name)) continue;
    const k = `${p.variant || ''}|${p.name}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(p);
  }
  // rules[tier][variant] = names at any item level; top[tier][variant] = names at item level 86+ (gold look:
  // "higher item level can be coloured differently", user, 15 Nov 2026). The 86+ price is poe.ninja's 86 group
  // when it has enough listings, and never below the base's usual price. plain[tier] = names without influence.
  const rules = { high: {}, low: {} };
  const top = { high: {}, low: {} };
  const plain = { high: [], low: [] };
  let bases = 0;
  for (const [k, prices] of groups) {
    const [variant, name] = k.split('|');
    if (!bestBase(name)) continue;
    const bp = basePrice(prices);
    const p86 = prices.find((p) => p.ilvl === TOP_ILVL && solid(p));
    const at86 = Math.max(bp ? bp.chaos : 0, p86 ? p86.chaos : 0);
    if (worth({ chaos: at86 }, MIN)) (top[worth({ chaos: at86 }, HIGH) ? 'high' : 'low'][variant] ||= []).push(name);
    if (!bp || !worth(bp, MIN)) continue;
    bases++;
    const tier = worth(bp, HIGH) ? 'high' : 'low';
    (rules[tier][variant] ||= []).push(name);
    if (!variant) plain[tier].push(name);
  }

  const style = {
    high: ['SetFontSize 45', 'SetTextColor 0 0 0 255', 'SetBorderColor 0 0 0 255', 'SetBackgroundColor 240 240 240 255',
      'PlayAlertSound 2 300', 'PlayEffect White', 'MinimapIcon 0 White Diamond'],
    // no text colour: white, magic and rare items keep their rarity colour on the grey background
    low: ['SetFontSize 40', 'SetBorderColor 255 255 255 255', 'SetBackgroundColor 50 50 50 240',
      'MinimapIcon 2 White Diamond'],
    // item level 86+: the same, in gold
    topHigh: ['SetFontSize 45', 'SetTextColor 0 0 0 255', 'SetBorderColor 0 0 0 255', 'SetBackgroundColor 255 200 60 255',
      'PlayAlertSound 2 300', 'PlayEffect Yellow', 'MinimapIcon 0 Yellow Diamond'],
    topLow: ['SetFontSize 40', 'SetBorderColor 255 200 60 255', 'SetBackgroundColor 60 45 10 240',
      'MinimapIcon 2 Yellow Diamond'],
  };
  // Unidentified Item Tier rules (user, 15 Nov 2026, "stricter"): every item on these bases already shows through
  // the price rules; at a high Item Tier it gets the louder "identify this" look instead.
  //   good base (magic and rare Tier 5) = NeverSink base rank 1 AND worth MIN+ as white
  //   rare Tier 4+ = NeverSink base rank 1 OR 2 AND worth MIN+ as white (rank 2 since 16 Nov 2026, "lax the rules")
  // MIN is 10c for every rarity since 17 Nov 2026 (was over 2c).
  const good = [...plain.high, ...plain.low].sort();
  const top2 = ranks.top2 || new Set();
  const ten = [];
  for (const [k, prices] of groups) {
    const [variant, name] = k.split('|');
    if (variant || (top2.size && !top2.has(name))) continue;
    const bp = basePrice(prices);
    if (bp && worth(bp, MIN)) ten.push(name);
  }
  ten.sort();
  const valueRare = ['SetTextColor 255 255 255 255', 'SetBorderColor 255 255 255 255'];

  const out = [];
  const stamp = priceData.fetched ? priceData.fetched.slice(0, 16).replace('T', ' ') + ' UTC' : 'unknown';
  // Order: Item Tier rules first (their look and sound say "identify this"), then the base prices, then the Hides.
  out.push(
    '#------------------------------------------------------------------------------------------------',
    '# 3c. Magic and rare items worth identifying, by Unidentified Item Tier (generated by tools/value-bases.js)',
    '#------------------------------------------------------------------------------------------------',
    `# Magic Tier 5 on a NeverSink rank 1 base worth ${MIN}c+ (${good.length}); rare Tier 5 on a rank 1 base worth ${MIN}c+ (${good.length}); rare Tier 4+ on a rank 1-2 base worth ${MIN}c+ (${ten.length}).`,
    `Show # VALUE MAGIC: Item Tier 5 magic items on NeverSink rank 1 bases worth ${MIN}c+ (top mod tiers; can sell as is)`,
    '\tAreaLevel >= 68',
    '\tRarity Magic',
    '\tUnidentifiedItemTier >= 5',
    `\tClass == ${q(GEAR_CLASSES)}`,
    `\tBaseType == ${q(good)}`,
    '\tSetFontSize 40',
    '\tSetTextColor 140 170 255 255',
    '\tSetBorderColor 255 255 255 255',
    '\tSetBackgroundColor 25 25 80 230',
    '\tMinimapIcon 2 White Diamond',
    '',
    `Show # VALUE RARE: Item Tier 5 on a NeverSink rank 1 base worth ${MIN}c+ as white`,
    '\tAreaLevel >= 68',
    '\tRarity Rare',
    '\tUnidentifiedItemTier >= 5',
    `\tClass == ${q(GEAR_CLASSES)}`,
    `\tBaseType == ${q(good)}`,
    '\tSetFontSize 45',
    ...valueRare.map((s) => `\t${s}`),
    '\tSetBackgroundColor 25 25 80 255',
    '\tPlayAlertSound 2 300',
    '\tPlayEffect White Temp',
    '\tMinimapIcon 1 White Diamond',
    '',
    `Show # VALUE RARE: Item Tier 4+ on a NeverSink rank 1-2 base worth ${MIN}c+ as white`,
    '\tAreaLevel >= 68',
    '\tRarity Rare',
    '\tUnidentifiedItemTier >= 4',
    `\tClass == ${q(GEAR_CLASSES)}`,
    `\tBaseType == ${q(ten)}`,
    '\tSetFontSize 42',
    ...valueRare.map((s) => `\t${s}`),
    '\tSetBackgroundColor 25 25 80 220',
    '\tMinimapIcon 2 White Diamond',
    '',
    '#------------------------------------------------------------------------------------------------',
    `# 3a. Bases worth selling (generated: poe.ninja ${priceData.league || ''} prices of ${stamp})`,
    '#------------------------------------------------------------------------------------------------',
    `# White, magic and rare items alike (user, 15 Nov 2026: a Scouring Orb makes any of them a white base), on NeverSink's`,
    `# rank 1 bases (${best.size}). WHITE, big, sound 2, beam = ${HIGH}c+; grey background (only when MIN < HIGH) = ${MIN}c+. Item level ${TOP_ILVL}+: the same in GOLD,`,
    `# priced at ${TOP_ILVL}. Any other item level: a base's price is that of its busiest item level on poe.ninja. A price needs`,
    `# ${MIN_LISTINGS}+ listings. Rebuild the filter to refresh.`,
  );
  for (const tier of ['high', 'low']) {
    const min = tier === 'high' ? HIGH : MIN;
    for (const variant of ['', ...INFLUENCES]) {
      const names = top[tier][variant];
      if (!names || !names.length) continue;
      out.push(
        `Show # VALUE BASE ${min}c+, item level ${TOP_ILVL}+${variant ? `: ${variant}` : ''}`,
        '\tRarity Normal Magic Rare',
        ...(variant ? [`\tHasInfluence ${variant}`] : []),
        `\tItemLevel >= ${TOP_ILVL}`,
        `\tBaseType == ${q([...new Set(names)].sort())}`,
        ...style[tier === 'high' ? 'topHigh' : 'topLow'].map((x) => `\t${x}`),
        '',
      );
    }
  }
  for (const tier of ['high', 'low']) {
    const min = tier === 'high' ? HIGH : MIN;
    for (const variant of ['', ...INFLUENCES]) {
      const names = rules[tier][variant];
      if (!names || !names.length) continue;
      out.push(
        `Show # VALUE BASE ${min}c+${variant ? `: ${variant}` : ''}`,
        '\tRarity Normal Magic Rare',
        ...(variant ? [`\tHasInfluence ${variant}`] : []),
        `\tBaseType == ${q([...new Set(names)].sort())}`,
        ...style[tier].map((x) => `\t${x}`),
        '',
      );
    }
  }
  out.push(
    `Hide # VALUE BASE: every other white/magic armour, weapon and jewellery item in maps (6-sockets, fractured and synthesised items excepted)`,
    '\tAreaLevel >= 68',
    '\tRarity Normal Magic',
    `\tClass == ${q(GEAR_CLASSES)}`,
    '\tSockets <= 5',
    '\tLinkedSockets <= 5',
    '\tFracturedItem False',
    '\tSynthesisedItem False',
    ...HIDDEN_LOOK,
    '',
    'Hide # VALUE RARE: every other unidentified rare armour, weapon and jewellery item in maps (influenced and fated too)',
    '\tAreaLevel >= 68',
    '\tRarity Rare',
    '\tIdentified False',
    `\tClass == ${q(GEAR_CLASSES)}`,
    '\tFracturedItem False',
    '\tSynthesisedItem False',
    '\tSockets <= 5',
    '\tLinkedSockets <= 4',
    ...HIDDEN_LOOK,
    '',
  );
  const rare = []; // everything is in section 3 now (kept so older blocks with "#%VALUE_RARES%" still build)
  return {
    lines: out, rareLines: rare, bases, good: good.length, ten: ten.length, min: MIN,
    bestCount: best.size,
    rules: [...out, ...rare].filter((l) => /^(Show|Hide)\b/.test(l)).length,
  };
}

module.exports = { fetchPrices, buildRules, GEAR_CLASSES };
