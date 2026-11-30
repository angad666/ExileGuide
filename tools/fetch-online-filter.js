'use strict';
// Downloads NeverSink's online filter from pathofexile.com: the same filter FilterBlade keeps re-tiered from the
// economy (his GitHub releases are only updated at release time). Needs your pathofexile.com login: the filter
// page only shows the text to a logged-in account.
//
//   node tools/fetch-online-filter.js [--id wvPeTJ] [--out filter/base-uberstrict.filter] [--sessid <POESESSID>]
//                                     [--source online|filterblade]
//
// The session ID is read from --sessid, the POESESSID environment variable, or user/poesessid.txt (git-ignored;
// --sessid saves it there). It is only sent to www.pathofexile.com, and the script only reads the filter page.
// Default --id is NeverSink's "NeverSink-5uberstr-softcore" (PoE 1, 5-UBER-STRICT).
//
// Without a working login (no session ID, or pathofexile.com refuses it: it expires about daily) the filter is made
// from FilterBlade instead: FilterBlade's economy-updated SOFT filter (no login needed, re-tiered every few hours)
// at the online filter's strictness, the way FilterBlade itself applies strictness (tools/neversink-strictness.js).
// Checked on 30 Nov 2026 against the online 5-UBER-STRICT and 6-UBER-PLUS-STRICT filters: same 919 rules, and
// the only on/off differences were tiers the economy had emptied or filled in between. --source filterblade
// skips the login.
const fs = require('fs');
const path = require('path');
const { applyStrictness } = require('./neversink-strictness');

const ROOT = path.join(__dirname, '..');
const SESS_FILE = path.join(ROOT, 'user', 'poesessid.txt');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
// NeverSink's online PoE 1 softcore filters and their strictness
const ONLINE = {
  GlLZt1: 'SOFT', GmjoTD: 'SEMI-STRICT', '5XMehq': 'STRICT', GmXoTD: 'VERY-STRICT', wvPeTJ: 'UBER-STRICT', Gg4zsE: 'UBER-PLUS-STRICT',
};
const FILTERBLADE_SOFT = "https://www.filterblade.xyz/datafiles/filters/NeverSink_AutoEcoUpdate_tmpstandard/NeverSink%27s%20filter%20-%200-SOFT.filter";
const SOFT_CACHE = path.join(ROOT, 'filter', 'neversink-economy-soft.filter'); // shared with build-filter.js (git-ignored)

class LoginError extends Error {}

const unescape = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const hdr = (text, k) => ((text.match(new RegExp(`^# ${k}:\\s*(.+?)\\s*$`, 'm')) || [])[1] || '');

function check(text, what) {
  if (hdr(text, 'AUTHOR') !== 'NeverSink') throw new Error(`${what} is not NeverSink's (AUTHOR: ${hdr(text, 'AUTHOR') || 'none'})`);
  const rules = (text.match(/^(Show|Hide)\b/gm) || []).length;
  if (rules < 300) throw new Error(`only ${rules} rules in ${what}; not saving it`);
  return rules;
}

async function online(id, sess) {
  if (!/^[0-9a-f]{32}$/i.test(sess)) throw new LoginError('no POESESSID');
  const r = await fetch(`https://www.pathofexile.com/item-filter/${encodeURIComponent(id)}`, { headers: { 'User-Agent': UA, Cookie: `POESESSID=${sess}` }, redirect: 'follow' });
  if (r.status === 401 || r.status === 403) throw new LoginError(`pathofexile.com refused the session (${r.status}): it has expired or you logged out`);
  if (!r.ok) throw new Error(`${r.status} fetching item filter ${id}`);
  const page = await r.text();
  const m = /<pre id="editor"[^>]*>([\s\S]*?)<\/pre>/.exec(page);
  if (!m) throw new Error('filter text not found on the page (pathofexile.com layout changed?)');
  const text = unescape(m[1]).replace(/\r?\n/g, '\r\n');
  const rules = check(text, `filter ${id}`);
  const updated = (/Last updated\s*:\s*([^<]+)</.exec(page) || [])[1];
  return { text, note: `NeverSink's online filter ${id}: ${hdr(text, 'VERSION')} ${hdr(text, 'TYPE')}, last updated ${updated ? updated.trim() : '?'} (${rules} rules)` };
}

async function filterblade(strictness) {
  let soft;
  // one download per hour is enough (a build fetches two strictnesses back to back); FilterBlade busts its cache hourly
  if (fs.existsSync(SOFT_CACHE) && Date.now() - fs.statSync(SOFT_CACHE).mtimeMs < 3600e3) soft = fs.readFileSync(SOFT_CACHE, 'utf8');
  else {
    const hour = new Date().toISOString().slice(0, 13).replace(/\D/g, '');
    const r = await fetch(`${FILTERBLADE_SOFT}?cacheBust=${hour}`, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ExileGuide-filter-builder' } });
    if (!r.ok) throw new Error(`FilterBlade: HTTP ${r.status}`);
    soft = (await r.text()).replace(/^﻿/, '');
    if (!/^# TYPE:\s*0-SOFT/m.test(soft) || soft.length < 200000) throw new Error('FilterBlade did not send a NeverSink SOFT filter');
    fs.writeFileSync(SOFT_CACHE, soft);
  }
  const text = applyStrictness(soft, strictness).replace(/\r?\n/g, '\r\n');
  const rules = check(text, 'the FilterBlade filter');
  return { text, note: `NeverSink's FilterBlade economy filter ${hdr(text, 'VERSION')} at ${strictness} (${rules} rules)` };
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
  const id = opt('--id', 'wvPeTJ');
  const out = opt('--out', path.join(ROOT, 'filter', 'base-uberstrict.filter'));
  const source = opt('--source', 'online');
  let sess = opt('--sessid');
  if (sess) { fs.mkdirSync(path.dirname(SESS_FILE), { recursive: true }); fs.writeFileSync(SESS_FILE, sess.trim()); }
  sess = (sess || process.env.POESESSID || (fs.existsSync(SESS_FILE) ? fs.readFileSync(SESS_FILE, 'utf8') : '')).trim();

  let got;
  if (source !== 'filterblade') {
    try { got = await online(id, sess); } catch (e) {
      if (!(e instanceof LoginError) || !ONLINE[id]) throw e;
      console.log(`No login (${e.message}); using FilterBlade instead. For pathofexile.com's copy, run again with --sessid <fresh POESESSID>.`);
    }
  }
  if (!got) {
    if (!ONLINE[id]) throw new Error(`no FilterBlade strictness known for online filter ${id}`);
    got = await filterblade(ONLINE[id]);
  }
  fs.writeFileSync(out, got.text);
  console.log(`Downloaded ${got.note}`);
  console.log(`Wrote ${path.relative(ROOT, out)}`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
