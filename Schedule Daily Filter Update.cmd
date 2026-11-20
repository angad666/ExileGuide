@echo off
rem Sets up a daily, hidden loot filter update on THIS PC (NeverSink's newest version + fresh poe.ninja prices).
rem   Schedule Daily Filter Update.cmd            -> every day at 09:00 (or as soon as the PC is on after that)
rem   Schedule Daily Filter Update.cmd -At 18:30  -> another time
rem   Schedule Daily Filter Update.cmd -Remove    -> stop it
rem Set it up on one PC only. The log is user\filter-update.log.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\schedule-filter-update.ps1" %*
echo.
pause
