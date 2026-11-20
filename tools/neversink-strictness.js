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

/** text of a NeverSink filter at any strictness -> the same filter at `level` (name or number) */
function applyStrictness(text, level) {
  const t = typeof level === 'number' ? level : LEVELS[String(level).toUpperCase()];
  if (t === undefined) throw new Error(`unknown strictness ${level}`);
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!RULE.test(lines[i])) {
      if (/^# TYPE:/.test(lines[i])) out.push(lines[i].replace(/(# TYPE:\s*)\S+/, `$1${FILE_TYPES[t + 1]}`));
      else out.push(lines[i]);
      continue;
    }
    let end = i + 1;
    while (end < lines.length && lines[end].trim() !== '' && !RULE.test(lines[end])) end++;
    let block = lines.slice(i, end);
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
    out.push(...block);
    i = end - 1;
  }
  return out.join(eol);
}

module.exports = { applyStrictness, LEVELS, FILE_TYPES };
