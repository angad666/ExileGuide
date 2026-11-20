# Registers a Windows scheduled task on THIS PC that runs tools\daily-filter-update.js once a day, hidden
# (same as "Daily Filter Update.cmd").
# If the PC is off or asleep at that time, it runs as soon as it can. Run it on one PC only: every PC shares
# the OneDrive folder, so one PC updating is enough.
#   powershell -ExecutionPolicy Bypass -File tools\schedule-filter-update.ps1 [-At 09:00] [-Remove]
param([string]$At = '09:00', [switch]$Remove)
$ErrorActionPreference = 'Stop'
$name = 'ExileGuide daily loot filter update'

if ($Remove) {
  Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
  "Removed the scheduled task '$name'."
  return
}

$root = Split-Path $PSScriptRoot -Parent
# The overlay's electron.exe runs the script as a windowless app: nothing pops up over the game. (conhost --headless
# starts nothing on Windows 11 26200; a background S4U task needs admin rights.)
$electron = Join-Path $root 'node_modules\electron\dist\electron.exe'
$script = Join-Path $root 'tools\daily-filter-update.js'
if (-not (Test-Path $electron)) { throw "Not found: $electron (run npm install in $root)" }
$action = New-ScheduledTaskAction -Execute $electron -Argument "`"$script`"" -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -Daily -At $At
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -ExecutionTimeLimit (New-TimeSpan -Minutes 15) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Force `
  -ErrorAction Stop -Description 'Updates the PoE loot filter (NeverSink base + poe.ninja prices). Log: ExileGuide\user\filter-update.log' | Out-Null
"Scheduled '$name' daily at $At on $env:COMPUTERNAME (runs late if the PC was off). Log: $root\user\filter-update.log"
