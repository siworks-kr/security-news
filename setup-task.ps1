# 작업 스케줄러에 "Daily Security Issue" 작업을 등록한다. 다시 실행하면 설정을 덮어쓴다.
# 사용: powershell -ExecutionPolicy Bypass -File setup-task.ps1 [-At 11:30]
param([string]$At = '11:30')

$ErrorActionPreference = 'Stop'
$name = 'Daily Security Issue'
$script = Join-Path $PSScriptRoot 'run.ps1'

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument ('-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "{0}"' -f $script) -WorkingDirectory $PSScriptRoot
$trigger = New-ScheduledTaskTrigger -Daily -At $At
# 놓친 실행은 켜진 뒤 바로, 배터리 사용 중에도 실행, 30분 넘으면 중단, 겹치면 새 실행은 건너뜀
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 30) -MultipleInstances IgnoreNew -RunOnlyIfNetworkAvailable
# Claude와 Git 로그인 정보를 쓰므로 로그인한 사용자 권한으로만 실행
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited

Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Principal $principal `
    -Description '공개 보안 피드를 모아 요약하고 GitHub Pages를 갱신합니다.' -Force | Out-Null
Get-ScheduledTask -TaskName $name | Get-ScheduledTaskInfo | Select-Object TaskName, NextRunTime
