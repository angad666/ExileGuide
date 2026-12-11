'use strict';
// GGG's official item filter information posts (filter-poe2/ggg/*.txt, read from pathofexile2.com with Claude in
// Chrome: the site renders posts with JavaScript). They override poe2db and the trade data, which can lag a patch:
// on the 1.0 launch day both still listed bases GGG had removed and lacked the new ones.
//
//   loadGgg()                      -> { classSplits, newItems, renamed, removed, sources }
//   eligibleBases(bases, ggg)      -> poe2db bases usable in the filter + provisional new bases without stats
//   sanitizeNeverSink(text, ggg)   -> NeverSink's filter with removed names taken out, renamed names renamed and split
//                                     classes expanded, so the game can load it before he updates (no-op after)
const fs = require('fs');
const path = require('path');
const { P } = require('./common');

function loadGgg() {
  const dir = path.join(P.dir, 'ggg');
  const g = { classSplits: {}, newItems: {}, renamed: {}, removed: new Set(), sources: [] };
  if (!fs.existsSync(dir)) return g;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.txt')).sort()) {
    g.sources.push(f);
    for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/)) {
      const k = line.slice(0, 2), v = line.slice(2);
      if (k === 'C:') { const [from, to] = v.split('>'); g.classSplits[from] = to.split('|'); }
      else if (k === 'N:' || k === 'S:') {
        const i = v.indexOf('='); const cls = v.slice(0, i);
        if (k === 'N:') (g.newItems[cls] = g.newItems[cls] || []).push(...v.slice(i + 1).split('|'));
      } else if (k === 'R:') for (const p of v.split('|')) { const [a, b] = p.split('>'); g.renamed[a] = b; }
      else if (k === 'X:') for (const n of v.split('|')) g.removed.add(n);
    }
  }
  // a later post can bring back something an earlier one removed
  for (const list of Object.values(g.newItems)) for (const n of list) g.removed.delete(n);
  return g;
}

// tag of a new base without stats, guessed from bases of its class ending in the same word ("Umbral Garb" -> Garb)
function guessTag(name, cls, known) {
  const last = name.split(' ').pop();
  const tags = new Set(known.filter((b) => b.class === cls && b.name.split(' ').pop() === last && b.detail)
    .map((b) => b.detail.tags.find((t) => /_armour$/.test(t))).filter(Boolean));
  return tags.size === 1 ? [...tags][0] : null;
}

// filter-poe2/stats-overrides.json: stats from another source while poe2db lacks or has stale data
function loadOverrides() {
  const f = path.join(P.dir, 'stats-overrides.json');
  if (!fs.existsSync(f)) return {};
  const o = JSON.parse(fs.readFileSync(f, 'utf8'));
  delete o._readme;
  return o;
}
function applyOverride(b, o) {
  const s = { ...b, statsSource: o.source };
  for (const k of ['phys', 'fire', 'cold', 'lightning', 'chaos', 'aps', 'crit', 'armour', 'evasion', 'es', 'reqLevel']) if (k in o) s[k] = o[k];
  s.detail = { ...(b.detail || { tags: o.tags || [] }), dropLevel: o.dropLevel || (b.detail && b.detail.dropLevel) || o.reqLevel };
  return s;
}

function eligibleBases(bases, ggg) {
  const out = [];
  const overrides = loadOverrides();
  const used = new Set();
  bases = bases.map((b) => {
    const o = overrides[b.class + '|' + b.name];
    if (!o || (o.replacesStatKey !== undefined && o.replacesStatKey !== null && o.replacesStatKey !== b.statKey)) return b;
    used.add(b.class + '|' + b.name);
    return applyOverride(b, o);
  });
  const plain = bases.filter((b) => b.droppable && !b.runeforged && !b.variant);
  const byClass = {};
  for (const b of plain) (byClass[b.class] = byClass[b.class] || []).push(b);
  for (const [cls, list] of Object.entries(byClass)) {
    const listed = new Set(ggg.newItems[cls] || []);
    // a class that is new in this patch (most of its bases are in GGG's new list): GGG's list is the whole class
    const complete = list.filter((b) => listed.has(ggg.renamed[b.name] || b.name)).length * 2 >= list.length;
    for (const b of list) {
      const name = ggg.renamed[b.name] || b.name;
      if (ggg.removed.has(name)) continue;
      if (complete ? !listed.has(name) : !(b.inTrade !== false || listed.has(name))) continue;
      out.push({ ...b, name, verified: true, why: listed.has(name) ? 'ggg-new' : 'trade' });
    }
  }
  // new in GGG's post but not on poe2db yet: no stats, so they cannot be ranked
  const known = new Set(out.map((b) => b.class + '|' + b.name));
  for (const [cls, names] of Object.entries(ggg.newItems)) {
    for (const name of names) {
      if (known.has(cls + '|' + name) || bases.some((b) => b.name === name && b.class === cls)) continue;
      const o = overrides[cls + '|' + name];
      if (o && o.replacesStatKey == null) {
        out.push({ ...applyOverride({ name, class: cls, droppable: true }, o), verified: true, why: 'ggg-new, stats override' });
        continue;
      }
      const tag = guessTag(name, cls, plain);
      out.push({ name, class: cls, provisional: true, verified: true, why: 'ggg-new, no stats yet', detail: { tags: tag ? [tag] : [], dropLevel: null } });
    }
  }
  return out;
}

const QUOTED = /"([^"]+)"/g;
function sanitizeNeverSink(text, ggg) {
  const lines = text.split(/\r?\n/);
  const stats = { removedNames: 0, renamedNames: 0, splitClasses: 0, rulesOff: 0 };
  let ruleStart = -1;
  const off = new Set();
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^#?(Show|Hide|Minimal)\b/.test(l)) ruleStart = i;
    else if (!l.trim()) ruleStart = -1;
    const m = /^(#?\s*)(BaseType|Class)(\s*(?:==|=)?\s*)(.*)$/.exec(l);
    if (!m || ruleStart < 0) continue;
    const [, pre, key, op, rest] = m;
    const names = [...rest.matchAll(QUOTED)].map((x) => x[1]);
    if (!names.length) continue;
    let out = [];
    for (const n of names) {
      if (key === 'Class' && ggg.classSplits[n]) { out.push(...ggg.classSplits[n]); stats.splitClasses++; }
      else if (key === 'BaseType' && ggg.removed.has(n)) stats.removedNames++;
      else if (key === 'BaseType' && ggg.renamed[n]) { out.push(ggg.renamed[n]); stats.renamedNames++; }
      else out.push(n);
    }
    out = [...new Set(out)];
    if (out.length === names.length && out.every((n, j) => n === names[j])) continue;
    if (!out.length) { off.add(ruleStart); continue; } // every item of the rule is gone: switch the rule off
    lines[i] = `${pre}${key}${op}${out.map((n) => `"${n}"`).join(' ')}`;
  }
  for (const s of off) {
    if (lines[s].startsWith('#')) continue; // already off
    stats.rulesOff++;
    for (let j = s; j < lines.length && lines[j].trim(); j++) if (!lines[j].startsWith('#')) lines[j] = '#' + lines[j];
  }
  return { text: lines.join('\r\n'), stats };
}

module.exports = { loadGgg, eligibleBases, sanitizeNeverSink };
