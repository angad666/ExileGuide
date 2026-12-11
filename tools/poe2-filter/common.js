'use strict';
// Shared paths and helpers for the PoE2 filter tools (tools/poe2-filter/*).
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const DIR = path.join(ROOT, 'filter-poe2');
const P = {
  root: ROOT,
  dir: DIR,
  config: path.join(DIR, 'config.json'),
  bases: path.join(DIR, 'bases.json'),
  neversink: path.join(DIR, 'neversink-soft.filter'),
  neversinkMeta: path.join(DIR, 'neversink-source.json'),
  highlights: path.join(DIR, 'highlights.md'),
  log: path.join(ROOT, 'user', 'poe2-filter-update.log'),
};
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';

const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);

// "1.0.0", "0.10.4a", "0.10.4a.2026.345.1" (FilterBlade economy build: year.day.hour) -> comparable parts
function parseVersion(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)([a-z]?)(?:\.(\d+)\.(\d+)\.(\d+))?/.exec(String(v || '').trim());
  if (!m) return null;
  return [+m[1], +m[2], +m[3], m[4] ? m[4].charCodeAt(0) - 96 : 0, +(m[5] || 0), +(m[6] || 0), +(m[7] || 0)];
}
function compareVersions(a, b) {
  const x = parseVersion(a) || [], y = parseVersion(b) || [];
  for (let i = 0; i < 7; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  return 0;
}
// release part only (1.0.0 vs 0.10.4a), without FilterBlade's economy timestamp
const releaseOf = (v) => { const p = parseVersion(v); return p ? p.slice(0, 4) : null; };

const header = (text, key) => ((new RegExp(`^# ${key}:\\s*(.+?)\\s*$`, 'm').exec(text) || [])[1] || '');

function documentsFolder() {
  if (process.platform !== 'win32') return null;
  try {
    const out = require('child_process').execSync('reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders" /v Personal', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const m = /Personal\s+REG_(?:EXPAND_)?SZ\s+(.+)/.exec(out);
    return m ? m[1].trim().replace(/%([^%]+)%/g, (s, v) => process.env[v] ?? s) : null;
  } catch { return null; }
}

// Documents\My Games\Path of Exile 2 (OneDrive-redirected Documents included)
function poe2Folder() {
  const home = os.homedir();
  const docs = documentsFolder();
  const cands = [];
  if (docs) cands.push(path.join(docs, 'My Games', 'Path of Exile 2'));
  cands.push(path.join(home, 'OneDrive', 'Documents', 'My Games', 'Path of Exile 2'), path.join(home, 'Documents', 'My Games', 'Path of Exile 2'));
  try { for (const d of fs.readdirSync(home)) if (/^OneDrive/i.test(d)) cands.push(path.join(home, d, 'Documents', 'My Games', 'Path of Exile 2')); } catch { /* ignore */ }
  return cands.find((p) => fs.existsSync(p)) || null;
}

module.exports = { P, UA, readJson, parseVersion, compareVersions, releaseOf, header, poe2Folder };
