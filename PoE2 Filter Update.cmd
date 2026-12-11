@echo off
rem Updates the PoE2 loot filter now (the same thing the daily scheduled task runs): newest NeverSink PoE2 filter
rem + top dagger / quarterstaff / armour base highlights, installed into Documents\My Games\Path of Exile 2,
rem then committed and pushed.   -NoPush: build and install only (for a PC that is not the publisher).
rem Log: user\poe2-filter-update.log. Reload the filter in game afterwards.
set ELECTRON_RUN_AS_NODE=1
if /i "%~1"=="-NoPush" ("%~dp0node_modules\electron\dist\electron.exe" "%~dp0tools\poe2-filter\daily.js" --no-push) else ("%~dp0node_modules\electron\dist\electron.exe" "%~dp0tools\poe2-filter\daily.js")
set ELECTRON_RUN_AS_NODE=
pause
