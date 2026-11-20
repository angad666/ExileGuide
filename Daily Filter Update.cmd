@echo off
rem Unattended version of "Update Loot Filter.cmd", the same thing the daily scheduled task runs
rem (see "Schedule Daily Filter Update.cmd"): NeverSink's newest version (his master branch) + fresh poe.ninja prices.
rem No pause. Output goes to user\filter-update.log. Reload the filter in game to use it.
set ELECTRON_RUN_AS_NODE=1
"%~dp0node_modules\electron\dist\electron.exe" "%~dp0tools\daily-filter-update.js"
set ELECTRON_RUN_AS_NODE=
