'use strict';
// Daily, unattended PoE2 filter update (Task Scheduler via tools/poe2-filter/schedule.ps1, or "PoE2 Filter Update.cmd"):
//   1. git pull (other PCs may have pushed config or filter changes)
//   2. fetch-ggg-posts.js GGG's "Item Filter Information" posts (new/renamed/removed items, class splits)
//      fetch-gamedata.js  exact base stats + item names of the live patch from GGG's patch CDN (only when the patch
//                         changes; failure: build with the last filter-poe2/gamedata.json)
//      fetch-bases.js     poe2db + GGG trade data (failure: build with the bases we have)
//   3. fetch-neversink.js newest NeverSink PoE2 filter (failure: build with the cached copy)
//   4. build.js           filter-poe2/<outputName> + install into Documents\My Games\Path of Exile 2
//      build-maps.js      the second filter for maps, filter-poe2/SSS-PoE2-Maps.filter (maps-config.json); its failure
//                         keeps the previous maps filter and does not stop the main one
//   5. git commit (only filter-poe2/) and push, when anything changed. The user's rule: every update is pushed.
// Log: user/poe2-filter-update.log. Started by the overlay's electron.exe as a windowless app (no console over the game);
// each step runs as Node in a child process. --no-push builds and commits nothing.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { P, readJson } = require('./common');

const MAX_LOG = 512 * 1024;
const log = (t) => { fs.mkdirSync(path.dirname(P.log), { recursive: true }); fs.appendFileSync(P.log, t.replace(/\r?\n/g, '\r\n')); process.stdout.write(t); };

function run(cmd, args, timeoutMin = 10) {
  const r = spawnSync(cmd, args, {
    cwd: P.root, env: { ...process.env, ELECTRON_RUN_AS_NODE: '1', GIT_TERMINAL_PROMPT: '0' }, encoding: 'utf8', windowsHide: true, timeout: timeoutMin * 60 * 1000,
  });
  const out = (r.stdout || '') + (r.stderr || '') + (r.error ? `${r.error.message}\n` : '');
  return { ok: r.status === 0 && !r.error, out };
}
const node = (script, args = []) => { const r = run(process.execPath, [path.join(__dirname, script), ...args]); log(r.out); return r.ok; };
const git = (...args) => { const r = run('git', args, 3); if (r.out.trim()) log(r.out); return r; };

function main() {
  const push = !process.argv.includes('--no-push');
  try {
    if (fs.existsSync(P.log) && fs.statSync(P.log).size > MAX_LOG) {
      const t = fs.readFileSync(P.log, 'utf8');
      fs.writeFileSync(P.log, t.slice(t.indexOf('\n=====', t.length / 2) + 1));
    }
  } catch { /* the log is only a log */ }
  log(`\n===== ${new Date().toLocaleString('en-GB', { hour12: false })} on ${os.hostname()}\n`);

  if (push && !git('pull', '--rebase', '--autostash').ok) log('git pull FAILED: building from the local copy\n');
  if (!node('fetch-ggg-posts.js')) log('GGG posts FAILED: using the posts already in filter-poe2/ggg\n');
  if (!node('fetch-gamedata.js')) log('game data FAILED: using the last filter-poe2/gamedata.json\n');
  if (!node('fetch-bases.js')) log('poe2db FAILED: using the bases already in filter-poe2/bases.json\n');
  if (!node('fetch-neversink.js')) log('NeverSink download FAILED: using the cached filter-poe2/neversink-soft.filter\n');
  if (!node('build.js')) { log('BUILD FAILED: the previous filter is unchanged\n'); return 1; }
  if (!node('build-maps.js')) log('MAPS BUILD FAILED: the previous SSS-PoE2-Maps.filter is unchanged\n');
  if (!push) { log('done (--no-push)\n'); return 0; }

  const dirty = run('git', ['status', '--porcelain', '--', 'filter-poe2']).out.trim();
  if (!dirty) { log('no changes to push\ndone\n'); return 0; }
  const ns = readJson(P.neversinkMeta, {});
  const cfg = readJson(P.config, {});
  git('add', '--', 'filter-poe2');
  const msg = `PoE2 filter: daily update (NeverSink ${ns.version || '?'} ${ns.source || ''} at ${cfg.strictness})`;
  if (!git('commit', '-m', msg, '--', 'filter-poe2').ok) { log('git commit FAILED\n'); return 1; }
  let pushed = git('push').ok;
  if (!pushed && git('pull', '--rebase', '--autostash').ok) pushed = git('push').ok;
  log(pushed ? 'pushed\ndone\n' : 'git push FAILED: the commit is local, the next run pushes it\n');
  return pushed ? 0 : 1;
}

let code = 1;
try { code = main(); } catch (e) { log(`FAILED: ${e.stack || e.message}\n`); }
// as an Electron app (the scheduled task) quit explicitly, as Node just exit
try { require('electron').app.exit(code); } catch { process.exit(code); }
