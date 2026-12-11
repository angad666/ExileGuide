// Paste into Claude in Chrome's javascript_tool on a GGG "Item Filter Information" post on pathofexile2.com
// (e.g. https://pathofexile2.com/community/post/1420). It leaves the post in window.__s in the format of
// filter-poe2/ggg/*.txt and returns its length; read it back in ~950-character slices (window.__s.slice(a, b)),
// because javascript_tool truncates long results. Add the "C:<old class>><new classes>" line by hand when the post
// splits a class (its sentence is free text), and the "#" header lines with the post URL and date.
(() => {
  const t = document.querySelector('main').innerText;
  const lines = t.split('\n').map((s) => s.trim()).filter(Boolean);
  const out = { classSplit: {}, newItems: {}, renamed: {}, removed: [] };
  let mode = null, cls = null, m;
  for (const l of lines) {
    if (l === 'Item Class Changes') { mode = 'split'; cls = null; continue; }
    if (l === 'New Items') { mode = 'new'; cls = null; continue; }
    if (l === 'Renamed Items') { mode = 'ren'; continue; }
    if (l === 'Removed Items') { mode = 'rem'; continue; }
    if (l === 'Build Guide Information' || l.startsWith('Posted by')) break;
    if ((m = /^Item [cC]lass: (.+)$/.exec(l))) { cls = m[1]; continue; }
    if (mode === 'split' && cls) (out.classSplit[cls] = out.classSplit[cls] || []).push(l);
    else if (mode === 'new' && cls) (out.newItems[cls] = out.newItems[cls] || []).push(l);
    else if (mode === 'ren' && (m = /^"(.+)" renamed to "(.+)"$/.exec(l))) out.renamed[m[1]] = m[2];
    else if (mode === 'rem') out.removed.push(l);
  }
  const skip = ['Stackable Currency', 'Skill Gems', 'Support Gems', 'Augment', 'Pinnacle Keys', 'Coin'];
  let s = '';
  for (const [c, v] of Object.entries(out.classSplit)) s += `S:${c}=${v.join('|')}\n`;
  for (const [c, v] of Object.entries(out.newItems)) if (!skip.includes(c)) s += `N:${c}=${v.join('|')}\n`;
  s += `R:${Object.entries(out.renamed).map(([a, b]) => `${a}>${b}`).join('|')}\n`;
  s += `X:${out.removed.join('|')}\n`;
  window.__s = s;
  return s.length;
})();
