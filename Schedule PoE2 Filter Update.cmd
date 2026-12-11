@echo off
rem Sets up the daily, hidden PoE2 filter update on THIS PC (rebuild, install, commit, push).
rem   Schedule PoE2 Filter Update.cmd            -> every day at 09:15 (or as soon as the PC is on after that)
rem   Schedule PoE2 Filter Update.cmd -At 18:30  -> another time
rem   Schedule PoE2 Filter Update.cmd -Remove    -> stop it
rem Set it up on one PC only. The log is user\poe2-filter-update.log.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\poe2-filter\schedule.ps1" %*
echo.
pause
