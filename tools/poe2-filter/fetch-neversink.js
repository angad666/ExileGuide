'use strict';
// NeverSink's newest PoE2 filter (SOFT, from which every strictness is made) -> filter-poe2/neversink-soft.filter.
//
//   node tools/poe2-filter/fetch-neversink.js
//
// Sources, newest release wins (the user's rule: "check FilterBlade, his PoE2 profile and his git, whichever is more
// recent"):
//   fb-economy  FilterBlade NeverSink_AutoEcoUpdate_<league>: his filter re-tiered from the economy every few hours
//               (version like 0.10.4a.2026.345.1 = release 0.10.4a, built day 345 hour 1)
//   fb-base     FilterBlade "NeverSink" folder: the plain release, often ahead of GitHub on patch day
//   github-rel  newest GitHub release of NeverSinkDev/NeverSink-Filter-for-PoE2
//   github-head the repo's default branch (can be ahead of the release)
//   poe2-profile his pathofexile2.com profile filters (NeverSink-0toosoft-PoE2 = SOFT), economy-updated by FilterBlade
// (www.pathofexile.com profile pages are behind Cloudflare; pathofexile2.com's internal-api is not).
// When releases tie, the newest economy build wins (FilterBlade's AutoEcoUpdate copy and his profile copy are both
// re-tiered by FilterBlade, and either can be a few hours ahead); on an exact tie the FilterBlade economy copy wins. FilterBlade only serves
// SOFT; the strictness is applied in build.js with tools/neversink-strictness.js (FilterBlade's own logic).
// If nothing can be downloaded, the cached copy stays and the script exits 1.
const fs = require('fs');
const { P, UA, readJson, compareVersions, releaseOf, header } = require('./common');

const REPO = 'NeverSinkDev/NeverSink-Filter-for-PoE2';
const SOFT = "NeverSink's filter 2 - 0-SOFT.filter";
const enc = encodeURIComponent;

async function download(url, json) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`${r.status}`);
  const t = json ? (await r.json()).filter || '' : await r.text();
  if (!/^#=+\r?\n# NeverSink/.test(t) || !/^Show\b/m.test(t)) throw new Error('not a NeverSink filter');
  return t;
}

async function main() {
  const cfg = readJson(P.config, {});
  const league = cfg.neversinkEconomy || 'tmpstandard';
  const bust = new Date().toISOString().slice(0, 13).replace(/\D/g, '');
  const fb = (folder) => `https://www.filterblade.xyz/datafilesPoe2/filters/${folder}/${enc(SOFT).replace(/'/g, '%27')}?cacheBust=${bust}`;

  const sources = [
    { id: 'fb-economy', url: fb(`NeverSink_AutoEcoUpdate_${league}`), rank: 3 },
    { id: 'fb-base', url: fb('NeverSink'), rank: 1 },
  ];
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { 'User-Agent': UA } });
    if (r.ok) {
      const tag = (await r.json()).tag_name;
      sources.push({ id: `github-rel ${tag}`, url: `https://raw.githubusercontent.com/${REPO}/${enc(tag)}/${enc(SOFT).replace(/'/g, '%27')}`, rank: 0 });
    }
  } catch { /* GitHub API down or rate limited: the raw branch below still works */ }
  // his pathofexile2.com profile (the online filters players follow): "NeverSink-0toosoft-PoE2" is the SOFT filter.
  // pathofexile2.com's JSON API has no Cloudflare check (www.pathofexile.com profile pages do).
  try {
    const r = await fetch('https://pathofexile2.com/internal-api/item-filters/ladder?sortBy=followers', { headers: { 'User-Agent': UA } });
    const soft = r.ok && ((await r.json()).filters || []).find((f) => f.owner === 'NeverSink#3349' && /0toosoft/i.test(f.filter_name));
    if (soft) sources.push({ id: `poe2-profile ${soft.id}`, url: `https://pathofexile2.com/internal-api/item-filters/${soft.id}`, rank: 2, json: true });
  } catch { /* profile listing unavailable */ }
  sources.push({ id: 'github-head', url: `https://raw.githubusercontent.com/${REPO}/HEAD/${enc(SOFT).replace(/'/g, '%27')}`, rank: 0 });

  const got = [];
  for (const s of sources) {
    try {
      s.text = await download(s.url, s.json);
      s.version = header(s.text, 'VERSION');
      got.push(s);
      console.log(`  ${s.id.padEnd(22)} ${s.version}`);
    } catch (e) { console.log(`  ${s.id.padEnd(22)} unavailable (${e.message})`); }
  }
  if (!got.length) {
    console.log('NeverSink: no source reachable, keeping the cached filter');
    process.exit(1);
  }
  // newest release first; on a tie the newest economy build (timestamp), then the FilterBlade economy copy (rank 3)
  got.sort((a, b) => compareVersions(releaseOf(b.version).join('.'), releaseOf(a.version).join('.'))
    || compareVersions(b.version, a.version) || (b.rank - a.rank));
  const best = got[0];
  const prev = readJson(P.neversinkMeta, {});
  const same = fs.existsSync(P.neversink) && fs.readFileSync(P.neversink, 'utf8') === best.text && prev.source === best.id;
  if (same) { console.log(`NeverSink: ${best.version} from ${best.id}, unchanged`); return; }
  fs.writeFileSync(P.neversink, best.text);
  fs.writeFileSync(P.neversinkMeta, JSON.stringify({
    version: best.version, source: best.id, url: best.url.replace(/\?cacheBust=\d+$/, ''), fetched: new Date().toISOString(),
    candidates: got.map((s) => ({ source: s.id, version: s.version })),
  }, null, 1) + '\n');
  console.log(`NeverSink: using ${best.version} from ${best.id}${prev.version && prev.version !== best.version ? ` (was ${prev.version} from ${prev.source})` : ''}`);
}

main().catch((e) => { console.error(`fetch-neversink FAILED: ${e.message}`); process.exit(1); });
