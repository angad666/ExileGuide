'use strict';
// Daily, unattended loot filter update (scheduled by tools/schedule-filter-update.ps1, or "Daily Filter Update.cmd"):
//   1. tools/update-base-filter.js --to master: filter/base.filter -> NeverSink's newest version (his master branch is
//      ahead of his tagged releases),
//   2. tools/build-filter.js: rebuilds SSS-Slayer-3.30.filter with fresh poe.ninja prices (cached prices if offline).
// Output is appended to user/filter-update.log. The scheduled task starts this with the overlay's electron.exe as a
// windowless app (no console pops up over the game); each step runs as Node in a child process.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LOG = path.join(ROOT, 'user', 'filter-update.log');
const MAX_LOG = 512 * 1024; // keep the log small: trim to the newest half when it grows past this

function log(text) {
  fs.mkdirSync(path.dirname(LOG), { recursive: true });
  fs.appendFileSync(LOG, text.replace(/\r?\n/g, '\r\n'));
}

function step(script, args) {
  const r = spawnSync(process.execPath, [path.join(__dirname, script), ...args], {
    cwd: ROOT, env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, encoding: 'utf8', windowsHide: true, timeout: 10 * 60 * 1000,
  });
  log((r.stdout || '') + (r.stderr || '') + (r.error ? `${r.error.message}\n` : ''));
  return r.status === 0 && !r.error;
}

function main() {
  try {
    if (fs.existsSync(LOG) && fs.statSync(LOG).size > MAX_LOG) {
      const t = fs.readFileSync(LOG, 'utf8');
      fs.writeFileSync(LOG, t.slice(t.indexOf('\n=====', t.length / 2) + 1));
    }
  } catch { /* the log is only a log */ }
  const stamp = new Date().toLocaleString('en-GB', { hour12: false });
  log(`\n===== ${stamp} on ${os.hostname()}\n`);
  if (!step('update-base-filter.js', ['--to', 'master'])) log('NeverSink update FAILED: building with the current base.filter\n');
  const ok = step('build-filter.js', []);
  log(ok ? 'done\n' : 'BUILD FAILED: the previous filter is unchanged\n');
  return ok ? 0 : 1;
}

const code = main();
// as an Electron app (the scheduled task) quit explicitly, as Node just exit
try { require('electron').app.exit(code); } catch { process.exit(code); }
