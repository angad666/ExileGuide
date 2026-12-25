'use strict';
// GGG's PoE2 "Item Filter Information" posts -> filter-poe2/ggg/post-<id>.txt (read by ggg.js).
//
//   node tools/poe2-filter/fetch-ggg-posts.js [--refetch]
//
// pathofexile2.com's own JSON API (found 2026-12-11 by watching the site's requests; no login, no Cloudflare):
//   /internal-api/community/posts?tags[]=announcement    News posts (id, title, createTime, author.staff)
//   /internal-api/community/posts?tags[]=patch-notes     Patch notes
//   /internal-api/community/posts/<id>                   one post; content = a ProseMirror document
// Staff posts whose title mentions "Item Filter" are parsed into the ggg/*.txt line format:
//   C:<old class>><new classes>   S:<class>=<bases>   N:<class>=<new items>   R:<old>><new>|...   X:<removed>|...
// New gems, currency, augments, pinnacle keys and coins are left out (gear only). Posts already saved are skipped.
const fs = require('fs');
const path = require('path');
const { P, UA } = require('./common');

const API = 'https://pathofexile2.com/internal-api/community';
const DIR = path.join(P.dir, 'ggg');
const SKIP_NEW = ['Stackable Currency', 'Skill Gems', 'Support Gems', 'Augment', 'Pinnacle Keys', 'Coin'];

async function getJson(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

// ProseMirror doc -> one line per paragraph / heading / list item
function docLines(node, out = []) {
  if (!node) return out;
  if (['paragraph', 'heading'].includes(node.type)) {
    const text = (node.content || []).map((c) => (c.type === 'hardBreak' ? '\n' : c.text || '')).join('');
    for (const l of text.split('\n')) if (l.trim()) out.push(l.trim());
    return out;
  }
  for (const c of node.content || []) docLines(c, out);
  return out;
}

function parsePost(lines) {
  const g = { splits: [], classSplit: {}, newItems: {}, renamed: [], removed: [] };
  let mode = null, cls = null, m;
  for (const l of lines) {
    if (/^Item Class Changes$/i.test(l)) { mode = 'split'; cls = null; continue; }
    if (/^New Items$/i.test(l)) { mode = 'new'; cls = null; continue; }
    if (/^Renamed Items$/i.test(l)) { mode = 'ren'; continue; }
    if (/^Removed Items$/i.test(l)) { mode = 'rem'; continue; }
    if (/^Build Guide Information$/i.test(l)) break;
    if ((m = /^Item [cC]lass: (.+)$/.exec(l))) { cls = m[1].trim(); continue; }
    if (mode === 'split') {
      // "The Shield item class has been split into three separate item classes: Tower Shields, Crest Shields, and Targes."
      if ((m = /^The (.+?) item class has been split into .*?item classes: (.+?)\.?$/.exec(l))) {
        g.splits.push([`${m[1]}s`.replace(/ss$/, 's'), m[2].split(/,\s*(?:and\s+)?|\s+and\s+/).map((s) => s.trim()).filter(Boolean)]);
      } else if (cls) (g.classSplit[cls] = g.classSplit[cls] || []).push(l);
    } else if (mode === 'new' && cls) (g.newItems[cls] = g.newItems[cls] || []).push(l);
    else if (mode === 'ren' && (m = /^"(.+)" renamed to "(.+)"$/.exec(l))) g.renamed.push(`${m[1]}>${m[2]}`);
    else if (mode === 'rem') g.removed.push(l);
  }
  return g;
}

function render(post, g) {
  const out = [
    `# GGG "${post.title}" (${post.author && post.author.name}, ${post.createTime})`,
    `# https://pathofexile2.com/community/post/${post.id}  (fetched by tools/poe2-filter/fetch-ggg-posts.js)`,
    '# C:<old class>><new classes>  S:<class>=<bases>  N:<class>=<new gear items>  R:<old>><new>|...  X:<removed>|...',
  ];
  for (const [from, to] of g.splits) out.push(`C:${from}>${to.join('|')}`);
  for (const [c, v] of Object.entries(g.classSplit)) out.push(`S:${c}=${v.join('|')}`);
  for (const [c, v] of Object.entries(g.newItems)) if (!SKIP_NEW.includes(c)) out.push(`N:${c}=${v.join('|')}`);
  if (g.renamed.length) out.push(`R:${g.renamed.join('|')}`);
  if (g.removed.length) out.push(`X:${g.removed.join('|')}`);
  return out.join('\n') + '\n';
}

async function main() {
  const refetch = process.argv.includes('--refetch');
  fs.mkdirSync(DIR, { recursive: true });
  const posts = [];
  for (const tag of ['announcement', 'patch-notes']) {
    // the list is oldest first, 20 per page: page through it with limit (max 40) + offset, or new posts are never seen
    for (let offset = 0, total = 1; offset < total; offset += 40) {
      const j = await getJson(`${API}/posts?tags[]=${tag}&limit=40&offset=${offset}`);
      posts.push(...(j.data || []));
      total = ((j.meta || {}).pagination || {}).total || 0;
    }
  }
  const wanted = posts.filter((p) => p.author && p.author.staff && /item filter/i.test(p.title));
  let saved = 0;
  for (const p of wanted) {
    const file = path.join(DIR, `post-${p.id}.txt`);
    if (fs.existsSync(file) && !refetch) continue;
    const post = (await getJson(`${API}/posts/${p.id}`)).data;
    const g = parsePost(docLines(post.content));
    const n = Object.values(g.newItems).flat().length;
    if (!n && !g.removed.length && !g.renamed.length && !g.splits.length) { console.log(`  post ${p.id} "${p.title}": nothing parsed, layout changed?`); continue; }
    fs.writeFileSync(file, render(post, g));
    saved++;
    console.log(`  saved post ${p.id} "${p.title}" (${p.createTime}): ${g.splits.length} class splits, ${n} new items, ${g.renamed.length} renamed, ${g.removed.length} removed`);
  }
  console.log(`GGG item filter posts: ${wanted.length} found${wanted.length ? ` (${wanted.map((p) => p.id).join(', ')})` : ''}, ${saved} new`);
}

main().catch((e) => { console.error(`fetch-ggg-posts FAILED: ${e.message}`); process.exit(1); });
