# Registers a Windows scheduled task on THIS PC that runs tools\poe2-filter\daily.js once a day, hidden:
# rebuilds the PoE2 filter, installs it into Documents\My Games\Path of Exile 2, commits and pushes filter-poe2\.
# If the PC is off or asleep at that time, it runs as soon as it can.
# Run it on one PC only (the publisher); other PCs get the filter with "PoE2 Filter Update.cmd -NoPush" or git pull.
#   powershell -ExecutionPolicy Bypass -File tools\poe2-filter\schedule.ps1 [-At 09:15] [-Remove]
param([string]$At = '09:15', [switch]$Remove)
$ErrorActionPreference = 'Stop'
$name = 'ExileGuide daily PoE2 filter update'

if ($Remove) {
  Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
  "Removed the scheduled task '$name'."
  return
}

$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
# The overlay's electron.exe runs the script as a windowless app: nothing pops up over the game.
$electron = Join-Path $root 'node_modules\electron\dist\electron.exe'
$script = Join-Path $root 'tools\poe2-filter\daily.js'
if (-not (Test-Path $electron)) { throw "Not found: $electron (run npm install in $root)" }
$action = New-ScheduledTaskAction -Execute $electron -Argument "`"$script`"" -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -Daily -At $At
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -ExecutionTimeLimit (New-TimeSpan -Minutes 30) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Force `
  -ErrorAction Stop -Description 'Updates the PoE2 loot filter (NeverSink + top base highlights) and pushes it. Log: ExileGuide\user\poe2-filter-update.log' | Out-Null
"Scheduled '$name' daily at $At on $env:COMPUTERNAME (runs late if the PC was off). Log: $root\user\poe2-filter-update.log"
