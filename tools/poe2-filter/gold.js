'use strict';
// Vendor-gold pickups (filter-poe2/gold.json): show the gold.json Class + Rarity pairs with the gold look, but only
// where the filter would otherwise hide them. In front of every final Hide rule (no Continue) that would catch one of
// them, a Show rule with the same conditions, narrowed to the gold classes of each rarity, is inserted. An item reaches
// that Hide rule only if nothing above showed it, so items the filter already shows keep their own look.
const fs = require('fs');
const path = require('path');
const { P, readJson } = require('./common');

const MARK = 'SSS-GOLD';
const RARITIES = ['Normal', 'Magic', 'Rare', 'Unique'];
const RULE = /^(Show|Hide|Minimal)\b/;
// lines that are actions (the look), not conditions
const ACTION = /^\s*(Set\w+|PlayEffect|MinimapIcon|PlayAlertSound\w*|CustomAlertSound\w*|DisableDropSound\w*|EnableDropSound\w*|Continue)\b/;
const quoted = (s) => [...s.matchAll(/"([^"]+)"/g)].map((m) => m[1]);

function rarities(line) {
  if (!line) return RARITIES;
  const m = /^\s*Rarity\s*(==|=|<=|>=|<|>|!=)?\s*(.*)$/.exec(line);
  const vals = m[2].split(/\s+/).filter(Boolean);
  const op = m[1] || '==';
  if (op === '==' || op === '=') return vals;
  if (op === '!=') return RARITIES.filter((r) => !vals.includes(r));
  const v = RARITIES.indexOf(vals[0]);
  return RARITIES.filter((_, i) => ({ '<': i < v, '<=': i <= v, '>': i > v, '>=': i >= v })[op]);
}
function classes(line, wanted) {
  if (!line) return wanted;
  const m = /^\s*Class\s*(==|=|!=)?\s*(.*)$/.exec(line);
  if (!m || m[1] === '!=') return null; // operator we don't model: leave the rule alone
  const names = quoted(m[2]);
  return m[1] ? wanted.filter((c) => names.includes(c)) : wanted.filter((c) => names.some((n) => c.includes(n)));
}

// lines: the filter as an array of lines; returns { lines, rules } with the gold Show rules inserted
function addGoldRules(lines, gold = readJson(path.join(P.dir, 'gold.json'), null)) {
  if (!gold || !gold.enabled) return { lines, rules: 0, hides: 0 };
  const out = [];
  let rules = 0, hides = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!/^Hide\b/.test(lines[i])) { out.push(lines[i]); continue; }
    let j = i + 1;
    while (j < lines.length && lines[j].trim() !== '' && !RULE.test(lines[j]) && !/^#\s*(Show|Hide|Minimal)\b/.test(lines[j])) j++;
    const body = lines.slice(i + 1, j).filter((l) => !/^\s*#/.test(l)); // commented-out lines inside a rule
    const conds = body.filter((l) => !ACTION.test(l));
    const continues = body.some((l) => /^\s*Continue\b/.test(l));
    const rar = rarities(conds.find((l) => /^\s*Rarity\b/.test(l)));
    const clsLine = conds.find((l) => /^\s*Class\b/.test(l));
    const other = conds.filter((l) => !/^\s*(Rarity|Class)\b/.test(l));
    const add = [];
    // a rule naming BaseTypes without a Class is about other items (currency, fragments, keys): leave it alone
    const baseOnly = !clsLine && conds.some((l) => /^\s*BaseType\b/.test(l));
    if (!continues && !baseOnly) {
      for (const r of ['Rare', 'Magic', 'Normal']) {
        const want = (gold.targets[r] || []);
        if (!want.length || !rar.includes(r)) continue;
        const cls = classes(clsLine, want);
        if (!cls || !cls.length) continue;
        add.push(`Show # ${MARK} ${r} vendor-gold pickup (would be hidden by: ${lines[i].replace(/^Hide\s*#?\s*/, '').slice(0, 80)})`,
          `\tRarity ${r}`, `\tClass == ${cls.map((c) => `"${c}"`).join(' ')}`, ...other, ...gold.style[r].map((l) => `\t${l}`), '');
        rules++;
      }
    }
    if (add.length) hides++;
    out.push(...add, lines[i]);
  }
  return { lines: out, rules, hides };
}

function report(gold = readJson(path.join(P.dir, 'gold.json'), null)) {
  if (!gold || !gold.enabled) return [];
  return ['', '## Vendor-gold pickups (filter-poe2/gold.json)', '',
    'Shown with the gold look (amber border, yellow hexagon, no sound) only where the filter would otherwise hide them:',
    ...Object.entries(gold.targets).map(([r, cs]) => `- ${r}: ${cs.join(', ')}`),
    '', 'Why: GGG\'s game data prices items by base + mods, so a rare is worth about the same in every class and size decides gold per slot (numbers in gold.json).'];
}

module.exports = { MARK, addGoldRules, report };

if (require.main === module) {
  // dry run on a built filter: node tools/poe2-filter/gold.js filter-poe2/SSS-PoE2.filter
  const text = fs.readFileSync(process.argv[2], 'utf8');
  const r = addGoldRules(text.split(/\r?\n/));
  console.log(`${r.rules} gold rules in front of ${r.hides} hide rules`);
}
