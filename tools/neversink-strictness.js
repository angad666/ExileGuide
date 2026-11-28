'use strict';
// NeverSink's strictness levels, applied the way FilterBlade applies them (filterblade.min.js:
// Filter.applyStrictness / FilterEntry.applyStrictnessTag). FilterBlade only keeps NeverSink's SOFT filter
// economy-updated ("NeverSink_AutoEcoUpdate_tmpstandard", re-tiered every few hours); every other strictness is
// made from it in the browser through the rules' strictness tags (%H2, %D5, %HS1, %DS3, %RH4 ...):
//   level  = 0 Regular, 1 Semi-Strict, 2 Strict, 3 Very Strict, 4 Uber Strict, 5 Uber Plus Strict (Soft = -1)
//   %H<n>  at level >= n: Hide (sounds, beams and minimap icons removed)
//   %D<n>  at level >= n: switched off
//   %HS<n> at level >= n: sounds/beams/icons removed, and at level > n: Hide       (not on switched-off rules)
//   %DS<n> at level >= n: sounds/beams/icons removed, and at level > n: switched off (not on switched-off rules)
//   %RH<n> at level >= n: switched on and Hide (sounds etc. removed); below n: switched off
const LEVELS = { 'SOFT': -1, 'REGULAR': 0, 'SEMI-STRICT': 1, 'STRICT': 2, 'VERY-STRICT': 3, 'UBER-STRICT': 4, 'UBER-PLUS-STRICT': 5 };
const FILE_TYPES = ['0-SOFT', '1-REGULAR', '2-SEMI-STRICT', '3-STRICT', '4-VERY-STRICT', '5-UBER-STRICT', '6-UBER-PLUS-STRICT'];
const HIGHLIGHT = /^#?\s*(PlayAlertSound|PlayAlertSoundPositional|CustomAlertSound|MinimapIcon|PlayEffect)\b/;
const RULE = /^#?(Show|Hide|Minimal)\b/;

function tagOf(header) {
  const comment = header.slice(header.indexOf('#', 1) + 1);
  for (const tok of comment.split(/\s+/)) {
    if (tok[0] !== '%') continue;
    // FilterBlade checks the prefixes in this order
    for (const kind of ['DS', 'HS', 'RH', 'RD', 'H', 'D']) {
      if (!tok.startsWith('%' + kind)) continue;
      const n = parseInt(tok.slice(kind.length + 1), 10);
      if (!isNaN(n) && n < 6) return [kind, n];
    }
  }
  return null;
}

const levelOf = (level) => {
  const t = typeof level === 'number' ? level : LEVELS[String(level).toUpperCase()];
  if (t === undefined) throw new Error(`unknown strictness ${level}`);
  return t;
};

/**
 * text of a NeverSink filter at any strictness -> the same filter at `level` (name or number).
 * `steps`: [[regex on the rule's first line, levels stricter (or looser, negative), names to keep?], ...]; the
 * first match wins, e.g. [[/\$type->uniques\b/, 1]] puts uniques one level above the rest. Kept names (optional
 * array of BaseType names) stay visible: when the stricter level hides or switches off a rule that names them, the
 * base-level rule for just those names is put right before it (marked !kept_at_base_strictness).
 */
function applyStrictness(text, level, steps = []) {
  const base = levelOf(level);
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!RULE.test(lines[i])) {
      if (/^# TYPE:/.test(lines[i])) out.push(lines[i].replace(/(# TYPE:\s*)\S+/, `$1${FILE_TYPES[base + 1]}`));
      else out.push(lines[i]);
      continue;
    }
    let end = i + 1;
    while (end < lines.length && lines[end].trim() !== '' && !RULE.test(lines[end])) end++;
    const original = lines.slice(i, end);
    const step = steps.find(([re]) => re.test(original[0]));
    const t = Math.max(-1, Math.min(5, base + (step ? step[1] : 0)));
    const block = applyTag(original, t);
    // step[2] = item names kept as they are at the base level: if the stricter level hides or switches off a rule
    // that names them, a copy of the base-level rule for just those names goes first
    const keep = step && step[2];
    const shown = (b) => !b[0].startsWith('#') && !/^Hide\b/.test(b[0]);
    if (keep && t !== base && shown(applyTag(original, base)) && !shown(block)) {
      const names = (original.find((l) => /^#?\s*BaseType\b/.test(l)) || '').match(/"[^"]+"/g) || [];
      const kept = names.filter((n) => keep.includes(n.slice(1, -1)));
      if (kept.length) {
        const copy = applyTag(original, base).map((l) => (/^\s*BaseType\b/.test(l) ? l.replace(/(BaseType\s*(==)?\s*).*/, `$1${kept.join(' ')}`) : l));
        copy[0] += ' !kept_at_base_strictness';
        out.push(...copy, '');
      }
    }
    out.push(...block);
    i = end - 1;
  }
  return out.join(eol);
}

/** one rule (array of lines) at strictness t */
function applyTag(original, t) {
  let block = original.slice();
  {
    const tag = tagOf(block[0]);
    let off = block[0].startsWith('#');
    const frozen = off;
    const strip = () => { block = [block[0], ...block.slice(1).filter((l) => !HIGHLIGHT.test(l.trim()))]; };
    const hide = () => { block[0] = block[0].replace(/^(#?)(Show|Minimal)\b/, '$1Hide'); };
    if (tag) {
      const [kind, n] = tag;
      if (t < n) { if (kind === 'RH') off = true; }
      // (rules NeverSink ships switched off are left as they are; checked against his GitHub files: SOFT -> REGULAR,
      // SEMI-STRICT, STRICT come out identical, VERY-STRICT/UBER-STRICT differ only inside switched-off rules)
      else if (kind === 'H') { if (!frozen) { strip(); hide(); } }
      else if (kind === 'RH') { strip(); off = false; hide(); }
      else if (kind === 'D') off = true;
      else if (!frozen && kind === 'DS') { strip(); if (t > n) off = true; }
      else if (!frozen && kind === 'HS') { strip(); if (t > n) hide(); }
    }
    if (off && !frozen) block = block.map((l) => `#${l}`); // switched off: every line commented
    else if (!off && frozen) block = block.map((l) => l.replace(/^#/, '')); // switched on again
  }
  return block;
}

module.exports = { applyStrictness, levelOf, LEVELS, FILE_TYPES };
