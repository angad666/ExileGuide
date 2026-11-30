@echo off
rem Builds the league-start loot filter into Documents\My Games\Path of Exile\SSS-Slayer-3.30.filter:
rem   NeverSink's economy-updated filter from FilterBlade at VERY-STRICT, uniques and divination cards at UBER-STRICT, essences and Timeless splinters at UBER-PLUS-STRICT, other currency at UBER-STRICT but Regal and Vaal Orbs kept (downloaded every build) + filter\sss-block.filter (item bases)
rem   + white bases worth 10c+ from live poe.ninja prices (needs internet, else the last prices it got)
rem   + 3.30 fixes. Needs internet, else the last downloads it got.
rem   Then reload the filter in game (Options > Game > Item Filter).
rem Runs the overlay's own Electron as Node, so no Node.js install is needed.
set ELECTRON_RUN_AS_NODE=1
"%~dp0node_modules\electron\dist\electron.exe" "%~dp0tools\build-filter.js" %*
set ELECTRON_RUN_AS_NODE=
echo.
pause
