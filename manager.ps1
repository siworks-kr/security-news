# Daily Security Issue 관리 프로그램 (창 방식)
# 사용: 관리프로그램.bat 을 더블클릭. 또는 powershell -STA -ExecutionPolicy Bypass -File manager.ps1
#   -Shot <폴더>: 탭 5개를 그림 파일로 저장하고 끝낸다(화면 점검용).
param([string]$Shot)

Add-Type -AssemblyName System.Windows.Forms, System.Drawing
[Windows.Forms.Application]::EnableVisualStyles()
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}

$Root = $PSScriptRoot
$Utf8 = New-Object Text.UTF8Encoding($false)
$Kst = [TimeZoneInfo]::FindSystemTimeZoneById('Korea Standard Time')
$TaskName = 'Daily Security Issue'
$SiteUrl = 'https://siworks-kr.github.io/security-news/'
$RepoUrl = 'https://github.com/siworks-kr/security-news'
$FeedsPath = Join-Path $Root 'feeds.json'
$LastRunPath = Join-Path $Root 'state\last-run.json'
$DayNames = 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
$DayLabels = '월', '화', '수', '목', '금', '토', '일'
$DayBits = @{ Sunday = 1; Monday = 2; Tuesday = 4; Wednesday = 8; Thursday = 16; Friday = 32; Saturday = 64 }
$Types = [ordered]@{ 'kisa' = 'KISA 보호나라 게시판 (RSS)'; 'cisa' = 'CISA 권고 (RSS)'; 'kev' = 'CISA KEV (JSON)'; 'news' = '언론사 기사 (RSS) - 이용 허락 필요' }

$Font = New-Object Drawing.Font('맑은 고딕', 10)
$Bold = New-Object Drawing.Font('맑은 고딕', 10, [Drawing.FontStyle]::Bold)
$Navy = [Drawing.Color]::FromArgb(11, 37, 69)

# ---------- 공통 함수 ----------
function Read-Json($path) { if (Test-Path $path) { [IO.File]::ReadAllText($path, $Utf8) | ConvertFrom-Json } }
function Save-Text($path, $text) { [IO.File]::WriteAllText($path, $text, $Utf8) }
function Get-KstNow { [TimeZoneInfo]::ConvertTime([DateTimeOffset]::UtcNow, $Kst) }
function Show-Info($msg) { [void][Windows.Forms.MessageBox]::Show($msg, $TaskName, 'OK', 'Information') }
function Show-Error($msg) { [void][Windows.Forms.MessageBox]::Show($msg, $TaskName, 'OK', 'Error') }
function Confirm-Ask($msg, $icon = 'Question') { [Windows.Forms.MessageBox]::Show($msg, $TaskName, 'YesNo', $icon) -eq 'Yes' }
function Open-Url($u) { Start-Process $u }
function Invoke-Git([string[]]$GitArgs) {
    $out = & git -C $Root @GitArgs 2>&1 | ForEach-Object { "$_" }
    [pscustomobject]@{ Code = $LASTEXITCODE; Out = ($out -join "`r`n").Trim() }
}
function Get-Text($url) {
    $wc = New-Object Net.WebClient
    $wc.Headers.Add('User-Agent', 'Mozilla/5.0 (DailySecurityIssue)')
    [Text.Encoding]::UTF8.GetString($wc.DownloadData($url))
}

function New-Ctl($type, $text, $x, $y, $w, $h, $parent) {
    $c = New-Object "Windows.Forms.$type"
    if ($null -ne $text) { $c.Text = $text }
    $c.Location = New-Object Drawing.Point($x, $y)
    if ($w) { $c.Width = $w }
    if ($h) { $c.Height = $h }
    $c.Font = $Font
    if ($parent) { $parent.Controls.Add($c) }
    return $c
}
function New-Btn($text, $x, $y, $w, $parent, $onClick) {
    $b = New-Ctl 'Button' $text $x $y $w 32 $parent
    if ($onClick) { $b.Add_Click($onClick) }
    return $b
}

# ---------- 창 ----------
$form = New-Object Windows.Forms.Form
$form.Text = 'Daily Security Issue 관리'
$form.Size = New-Object Drawing.Size(880, 660)
$form.StartPosition = 'CenterScreen'
$form.Font = $Font
$form.MinimumSize = $form.Size

$head = New-Object Windows.Forms.Panel
$head.Dock = 'Top'; $head.Height = 62; $head.BackColor = $Navy
$form.Controls.Add($head)
$h1 = New-Ctl 'Label' 'Daily Security Issue 관리' 16 8 500 28 $head
$h1.Font = New-Object Drawing.Font('맑은 고딕', 14, [Drawing.FontStyle]::Bold); $h1.ForeColor = 'White'
$siteLink = New-Ctl 'LinkLabel' $SiteUrl 18 36 500 20 $head
$siteLink.LinkColor = [Drawing.Color]::FromArgb(201, 216, 238)
$siteLink.Add_LinkClicked({ Open-Url $SiteUrl })

$tabs = New-Object Windows.Forms.TabControl
$tabs.Dock = 'Fill'; $tabs.Padding = New-Object Drawing.Point(14, 6)
$form.Controls.Add($tabs); $tabs.BringToFront()
function New-Tab($title) { $t = New-Object Windows.Forms.TabPage; $t.Text = $title; $t.BackColor = 'White'; $tabs.TabPages.Add($t); $t }
$tAuto = New-Tab '1. 자동 실행'
$tManual = New-Tab '2. 수동 실행'
$tFeeds = New-Tab '3. 수집 항목'
$tGit = New-Tab '4. GitHub 게시'
$tEtc = New-Tab '5. 기타'

# ======================================================================
# 1. 자동 실행
# ======================================================================
New-Ctl 'Label' '작업 스케줄러가 정해진 시각에 수집·요약·게시를 자동으로 실행합니다. PC가 꺼져 있었으면 켜진 뒤 바로 실행합니다.' 20 16 820 24 $tAuto | Out-Null
$gRepeat = New-Ctl 'GroupBox' '반복' 20 50 400 190 $tAuto
$rbDaily = New-Ctl 'RadioButton' '매일' 16 28 200 26 $gRepeat
$rbWeekday = New-Ctl 'RadioButton' '평일만 (월~금, 주말 제외)' 16 58 300 26 $gRepeat
$rbCustom = New-Ctl 'RadioButton' '요일 직접 선택' 16 88 200 26 $gRepeat
$dayBoxes = @()
for ($i = 0; $i -lt 7; $i++) {
    $cb = New-Ctl 'CheckBox' $DayLabels[$i] (34 + $i * 50) 122 48 26 $gRepeat
    $cb.Tag = $DayNames[$i]; $dayBoxes += $cb
}
$updateDays = { foreach ($cb in $dayBoxes) { $cb.Enabled = $rbCustom.Checked } }
$rbDaily.Add_CheckedChanged($updateDays); $rbWeekday.Add_CheckedChanged($updateDays); $rbCustom.Add_CheckedChanged($updateDays)

$gTime = New-Ctl 'GroupBox' '실행 시각' 440 50 200 190 $tAuto
$timePick = New-Ctl 'DateTimePicker' $null 20 34 120 30 $gTime
$timePick.Format = 'Custom'; $timePick.CustomFormat = 'HH:mm'; $timePick.ShowUpDown = $true
$timePick.Font = New-Object Drawing.Font('맑은 고딕', 14)
New-Ctl 'Label' '시:분 (24시간)' 20 80 160 24 $gTime | Out-Null

$gStatus = New-Ctl 'GroupBox' '현재 상태' 20 252 820 150 $tAuto
$lblStatus = New-Ctl 'Label' '' 16 26 790 116 $gStatus

$btnSaveSch = New-Btn '저장 (등록·변경)' 20 418 160 $tAuto $null
$btnToggle = New-Btn '끄기' 190 418 110 $tAuto $null
$btnDelSch = New-Btn '삭제' 310 418 110 $tAuto $null
$btnRefSch = New-Btn '새로고침' 430 418 110 $tAuto $null
New-Ctl 'Label' '※ 저장하면 작업이 켜진 상태로 등록됩니다. 로그인한 상태에서만 실행됩니다(Claude·Git 로그인 정보 사용).' 20 462 820 24 $tAuto | Out-Null

function Get-Schedule {
    $t = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
    if (-not $t) { return $null }
    $tr = @($t.Triggers)[0]
    $time = '11:30'
    if ($tr.StartBoundary -match 'T(\d{2}:\d{2})') { $time = $Matches[1] }
    $days = @('Daily')
    if ($tr.CimClass.CimClassName -eq 'MSFT_TaskWeeklyTrigger') {
        $days = @($DayNames | Where-Object { $tr.DaysOfWeek -band $DayBits[$_] })
    }
    $info = Get-ScheduledTaskInfo -TaskName $TaskName
    [pscustomobject]@{ Task = $t; Time = $time; Days = $days; Enabled = ($t.State -ne 'Disabled'); State = "$($t.State)"; Info = $info }
}
function Get-DaysText($days) {
    if ($days -contains 'Daily') { return '매일' }
    if (($days -join ',') -eq 'Monday,Tuesday,Wednesday,Thursday,Friday') { return '평일만 (월~금)' }
    return (($days | ForEach-Object { $DayLabels[[array]::IndexOf($DayNames, $_)] }) -join ', ')
}
function Get-LastRunText {
    $r = Read-Json $LastRunPath
    if (-not $r) { return '마지막 실행 기록: 없음' }
    $res = switch ($r.result) { 'ok' { '성공' } 'partial' { '일부 실패' } 'fail' { '실패' } 'running' { '실행 중' } default { $r.result } }
    $s = "마지막 실행: $($r.start) ~ $($r.end)  ·  결과: $res  ·  새 글 $($r.newItems)건  ·  $($r.publish)"
    if (@($r.failedFeeds).Count) { $s += "`r`n수집 실패: " + (@($r.failedFeeds) -join ', ') }
    if ($r.message) { $s += "`r`n오류: $($r.message)" }
    return $s
}
function Update-AutoTab {
    $s = Get-Schedule
    if (-not $s) {
        $lblStatus.Text = "자동 실행이 등록되어 있지 않습니다.`r`n반복 방식과 시각을 고른 뒤 [저장]을 누르세요.`r`n`r`n" + (Get-LastRunText)
        $rbDaily.Checked = $true; $timePick.Value = [datetime]::Today.AddHours(11).AddMinutes(30)
        $btnToggle.Enabled = $false; $btnDelSch.Enabled = $false
        & $updateDays; return
    }
    $timePick.Value = [datetime]::ParseExact($s.Time, 'HH:mm', $null)
    if ($s.Days -contains 'Daily') { $rbDaily.Checked = $true }
    elseif (($s.Days -join ',') -eq 'Monday,Tuesday,Wednesday,Thursday,Friday') { $rbWeekday.Checked = $true }
    else { $rbCustom.Checked = $true }
    foreach ($cb in $dayBoxes) { $cb.Checked = ($s.Days -contains $cb.Tag) -or ($s.Days -contains 'Daily') -or ($rbWeekday.Checked -and $cb.Tag -notin 'Saturday', 'Sunday') }
    & $updateDays
    $state = if (-not $s.Enabled) { '꺼짐 (실행하지 않음)' } elseif ($s.State -eq 'Running') { '실행 중' } else { '사용 중' }
    $next = if ($s.Enabled -and $s.Info.NextRunTime) { $s.Info.NextRunTime.ToString('yyyy-MM-dd (ddd) HH:mm') } else { '-' }
    $lblStatus.Text = "상태: $state`r`n일정: $(Get-DaysText $s.Days) $($s.Time)`r`n다음 실행: $next`r`n`r`n" + (Get-LastRunText)
    $btnToggle.Enabled = $true; $btnDelSch.Enabled = $true
    $btnToggle.Text = $(if ($s.Enabled) { '끄기' } else { '켜기' })
}
$btnSaveSch.Add_Click({
    if ($rbDaily.Checked) { $days = @('Daily') }
    elseif ($rbWeekday.Checked) { $days = @('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday') }
    else { $days = @($dayBoxes | Where-Object { $_.Checked } | ForEach-Object { $_.Tag }) }
    if (-not $days.Count) { Show-Error '요일을 하나 이상 고르세요.'; return }
    if ($days.Count -eq 7) { $days = @('Daily') }
    try {
        & (Join-Path $Root 'setup-task.ps1') -At $timePick.Value.ToString('HH:mm') -Days $days | Out-Null
        Update-AutoTab
        Show-Info ("자동 실행을 저장했습니다.`r`n{0} {1}" -f (Get-DaysText $days), $timePick.Value.ToString('HH:mm'))
    } catch { Show-Error ("저장하지 못했습니다.`r`n" + $_.Exception.Message) }
})
$btnToggle.Add_Click({
    $s = Get-Schedule; if (-not $s) { return }
    if ($s.Enabled) { Disable-ScheduledTask -TaskName $TaskName | Out-Null } else { Enable-ScheduledTask -TaskName $TaskName | Out-Null }
    Update-AutoTab
})
$btnDelSch.Add_Click({
    if (Confirm-Ask '자동 실행 작업을 삭제할까요? 게시판은 그대로 남고 갱신만 멈춥니다.' 'Warning') {
        Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false; Update-AutoTab
    }
})
$btnRefSch.Add_Click({ Update-AutoTab })

# ======================================================================
# 2. 수동 실행
# ======================================================================
New-Ctl 'Label' '지금 바로 피드를 모아 요약하고 사이트에 게시합니다. 보통 1~3분 걸립니다.' 20 16 820 24 $tManual | Out-Null
$btnRun = New-Btn '▶ 지금 수집하고 게시' 20 48 240 $tManual $null
$btnRun.Height = 44; $btnRun.Font = $Bold; $btnRun.BackColor = [Drawing.Color]::FromArgb(23, 92, 211); $btnRun.ForeColor = 'White'; $btnRun.FlatStyle = 'Flat'
New-Btn '사이트 열기' 274 54 130 $tManual { Open-Url $SiteUrl } | Out-Null
$lblRun = New-Ctl 'Label' '대기 중' 20 104 820 44 $tManual
$lblRun.Font = $Bold
$txtLog = New-Ctl 'TextBox' '' 20 152 820 330 $tManual
$txtLog.Multiline = $true; $txtLog.ReadOnly = $true; $txtLog.ScrollBars = 'Vertical'; $txtLog.BackColor = [Drawing.Color]::FromArgb(246, 248, 251)

$script:runProc = $null; $script:runLog = ''; $script:runPos = 0
$runTimer = New-Object Windows.Forms.Timer; $runTimer.Interval = 500
function Read-NewLog {
    if (-not (Test-Path $script:runLog)) { return }
    $fs = [IO.File]::Open($script:runLog, 'Open', 'Read', 'ReadWrite')
    try {
        if ($fs.Length -le $script:runPos) { return }
        $fs.Position = $script:runPos
        $buf = New-Object byte[] ($fs.Length - $script:runPos)
        $n = $fs.Read($buf, 0, $buf.Length); $script:runPos += $n
        $txtLog.AppendText($Utf8.GetString($buf, 0, $n))
    } finally { $fs.Close() }
}
$runTimer.Add_Tick({
    Read-NewLog
    if ($script:runProc -and $script:runProc.HasExited) {
        $runTimer.Stop(); Read-NewLog
        $r = Read-Json $LastRunPath
        if ($txtLog.Text -match '다른 실행이 진행 중') { $lblRun.Text = '다른 실행(자동 실행)이 진행 중이라 건너뛰었습니다. 잠시 뒤 다시 누르세요.'; $lblRun.ForeColor = 'DarkOrange' }
        elseif ($r -and $r.result -in 'ok', 'partial') {
            $msg = "완료: 새 글 $($r.newItems)건 · $($r.publish)"
            if (@($r.failedFeeds).Count) { $msg += ' · 수집 실패: ' + (@($r.failedFeeds) -join ', ') }
            if ($r.publish -eq '게시 완료') { $msg += "`r`n사이트에는 1분쯤 뒤에 반영됩니다." }
            $lblRun.Text = $msg; $lblRun.ForeColor = $(if ($r.result -eq 'ok') { 'DarkGreen' } else { 'DarkOrange' })
        } else { $lblRun.Text = '실패: ' + $(if ($r) { $r.message } else { '로그를 확인하세요.' }); $lblRun.ForeColor = 'Firebrick' }
        $btnRun.Enabled = $true; Update-AutoTab
    }
})
$btnRun.Add_Click({
    $btnRun.Enabled = $false; $txtLog.Clear()
    $lblRun.Text = '실행 중... 창을 닫아도 실행은 계속됩니다.'; $lblRun.ForeColor = $Navy
    $script:runLog = Join-Path $Root ('logs\{0:yyyy-MM-dd}.log' -f (Get-KstNow))
    $script:runPos = $(if (Test-Path $script:runLog) { (Get-Item $script:runLog).Length } else { 0 })
    $script:runProc = Start-Process powershell.exe -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "{0}"' -f (Join-Path $Root 'run.ps1')) `
        -WorkingDirectory $Root -WindowStyle Hidden -PassThru
    $null = $script:runProc.Handle
    $runTimer.Start()
})

# ======================================================================
# 3. 수집 항목
# ======================================================================
New-Ctl 'Label' '체크를 끄면 그 피드는 수집하지 않습니다. 바꾼 뒤 [저장]을 눌러야 적용됩니다.' 20 12 820 24 $tFeeds | Out-Null
$grid = New-Object Windows.Forms.DataGridView
$grid.Location = New-Object Drawing.Point(20, 40); $grid.Size = New-Object Drawing.Size(820, 150)
$grid.Font = $Font; $grid.AllowUserToAddRows = $false; $grid.AllowUserToDeleteRows = $false; $grid.RowHeadersVisible = $false
$grid.SelectionMode = 'FullRowSelect'; $grid.MultiSelect = $false; $grid.BackgroundColor = 'White'; $grid.AutoSizeColumnsMode = 'Fill'
$colOn = New-Object Windows.Forms.DataGridViewCheckBoxColumn; $colOn.HeaderText = '사용'; $colOn.FillWeight = 12
$colName = New-Object Windows.Forms.DataGridViewTextBoxColumn; $colName.HeaderText = '이름'; $colName.FillWeight = 26
$colType = New-Object Windows.Forms.DataGridViewTextBoxColumn; $colType.HeaderText = '형식'; $colType.FillWeight = 32; $colType.ReadOnly = $true
$colUrl = New-Object Windows.Forms.DataGridViewTextBoxColumn; $colUrl.HeaderText = '주소'; $colUrl.FillWeight = 100
foreach ($c in $colOn, $colName, $colType, $colUrl) { [void]$grid.Columns.Add($c) }
$tFeeds.Controls.Add($grid)
$btnDelFeed = New-Btn '선택한 피드 삭제' 20 196 160 $tFeeds $null
$btnTestSel = New-Btn '선택한 피드 주소 확인' 190 196 190 $tFeeds $null

$gAdd = New-Ctl 'GroupBox' '피드 추가' 20 236 820 104 $tFeeds
New-Ctl 'Label' '이름' 14 30 40 24 $gAdd | Out-Null
$txtName = New-Ctl 'TextBox' '' 58 27 170 26 $gAdd
New-Ctl 'Label' '형식' 244 30 40 24 $gAdd | Out-Null
$cmbType = New-Ctl 'ComboBox' $null 288 27 300 26 $gAdd
$cmbType.DropDownStyle = 'DropDownList'; foreach ($k in $Types.Keys) { [void]$cmbType.Items.Add($Types[$k]) }; $cmbType.SelectedIndex = 0
New-Ctl 'Label' '주소' 14 66 40 24 $gAdd | Out-Null
$txtUrl = New-Ctl 'TextBox' '' 58 63 530 26 $gAdd
$btnTestNew = New-Btn '주소 확인' 600 24 100 $gAdd $null
$btnAddFeed = New-Btn '추가' 600 60 100 $gAdd $null

$gOpt = New-Ctl 'GroupBox' '옵션' 20 348 820 92 $tFeeds
$chkDigest = New-Ctl 'CheckBox' '"금일 보안 동향" 만들기' 14 28 220 26 $gOpt
New-Ctl 'Label' '새 글 수집 기간(일)' 250 30 140 24 $gOpt | Out-Null
$numBack = New-Ctl 'NumericUpDown' $null 392 27 60 26 $gOpt; $numBack.Minimum = 1; $numBack.Maximum = 30
New-Ctl 'Label' '보관 기간(일)' 470 30 100 24 $gOpt | Out-Null
$numKeep = New-Ctl 'NumericUpDown' $null 572 27 70 26 $gOpt; $numKeep.Minimum = 7; $numKeep.Maximum = 365
New-Ctl 'Label' '요약 모델' 660 30 70 24 $gOpt | Out-Null
$cmbModel = New-Ctl 'ComboBox' $null 732 27 76 26 $gOpt; $cmbModel.DropDownStyle = 'DropDownList'; [void]$cmbModel.Items.AddRange(@('sonnet', 'opus', 'haiku'))
New-Ctl 'Label' '수집 기간: 처음 실행하거나 빠진 날이 있을 때 며칠 전 글까지 가져올지. 보관 기간: 게시판에 남겨 둘 기간.' 14 60 800 24 $gOpt | Out-Null

$btnSaveFeeds = New-Btn '저장' 20 452 120 $tFeeds $null
$btnSaveFeeds.Font = $Bold
$btnUndoFeeds = New-Btn '되돌리기' 150 452 120 $tFeeds $null

$script:feedRows = @()   # 각 행의 원본 피드(id, type, perDay)
function Get-TypeKey($label) { foreach ($k in $Types.Keys) { if ($Types[$k] -eq $label) { return $k } }; return $label }
function Update-FeedsTab {
    $cfg = Read-Json $FeedsPath
    $grid.Rows.Clear(); $script:feedRows = @()
    foreach ($f in $cfg.feeds) {
        $on = -not ($f.PSObject.Properties['enabled'] -and -not $f.enabled)
        $tl = $(if ($Types.Contains($f.type)) { ($Types[$f.type] -split ' \(')[0] } else { $f.type })
        [void]$grid.Rows.Add($on, $f.name, $tl, $f.url)
        $script:feedRows += $f
    }
    $chkDigest.Checked = -not ($cfg.PSObject.Properties['digest'] -and -not $cfg.digest)
    $numBack.Value = [Math]::Max(1, [Math]::Min(30, [int]$cfg.backfillDays))
    $numKeep.Value = [Math]::Max(7, [Math]::Min(365, [int]$cfg.retentionDays))
    $cmbModel.SelectedItem = $(if ($cfg.model) { $cfg.model } else { 'sonnet' })
}
function Test-FeedUrl($type, $url) {
    try {
        $text = Get-Text $url
        if ($type -eq 'kev') {
            try { $n = @(($text | ConvertFrom-Json).vulnerabilities).Count } catch { throw 'JSON 형식이 아닙니다. CISA KEV JSON 주소인지 확인하세요.' }
            $what = '취약점'
        } else {
            try { $n = @(([xml]$text).rss.channel.item).Count } catch { throw 'RSS 형식이 아닙니다. 웹 페이지 주소가 아니라 RSS 주소를 넣으세요.' }
            $what = '글'
        }
        if ($n -lt 1) { throw '받은 내용에서 항목을 찾지 못했습니다. 형식이 맞는지 확인하세요.' }
        Show-Info "정상입니다. $what ${n}개를 받았습니다.`r`n$url"
    } catch { Show-Error "주소를 확인하지 못했습니다.`r`n$url`r`n`r`n$($_.Exception.Message)" }
}
$btnTestNew.Add_Click({
    if (-not $txtUrl.Text.Trim()) { Show-Error '주소를 입력하세요.'; return }
    Test-FeedUrl (Get-TypeKey $cmbType.SelectedItem) $txtUrl.Text.Trim()
})
$btnTestSel.Add_Click({
    if (-not $grid.CurrentRow) { return }
    $f = $script:feedRows[$grid.CurrentRow.Index]
    Test-FeedUrl $f.type ([string]$grid.CurrentRow.Cells[3].Value)
})
$btnAddFeed.Add_Click({
    $name = $txtName.Text.Trim(); $url = $txtUrl.Text.Trim(); $type = Get-TypeKey $cmbType.SelectedItem
    if (-not $name -or -not $url) { Show-Error '이름과 주소를 입력하세요.'; return }
    if ($url -notmatch '^https?://') { Show-Error '주소는 http:// 또는 https:// 로 시작해야 합니다.'; return }
    if ($type -eq 'news') {
        $ok = Confirm-Ask ("언론사 기사는 저작권이 언론사에 있습니다.`r`n" +
            "기사를 AI로 요약해 공개하려면 먼저 해당 언론사의 이용 허락을 받아야 합니다(2026-12-21 결정).`r`n`r`n" +
            "이용 허락을 받았습니까? [예]를 누르면 추가합니다.") 'Warning'
        if (-not $ok) { return }
    }
    $id = '{0}-{1}' -f $type, (Get-Date).ToString('yyMMddHHmmss')
    $f = [pscustomobject]@{ id = $id; name = $name; enabled = $true; type = $type; url = $url }
    if ($type -eq 'news') { $f | Add-Member -NotePropertyName perDay -NotePropertyValue 10 }
    [void]$grid.Rows.Add($true, $name, ($Types[$type] -split ' \(')[0], $url)
    $script:feedRows += $f
    $txtName.Clear(); $txtUrl.Clear()
    Show-Info "목록에 추가했습니다. [저장]을 눌러야 적용됩니다."
})
$btnDelFeed.Add_Click({
    if (-not $grid.CurrentRow) { return }
    $i = $grid.CurrentRow.Index
    if (-not (Confirm-Ask ("'{0}' 피드를 목록에서 뺄까요? 잠시 쉬게 하려면 삭제 대신 [사용] 체크만 끄세요." -f $grid.Rows[$i].Cells[1].Value))) { return }
    $grid.Rows.RemoveAt($i)
    $script:feedRows = @($script:feedRows | Select-Object -Index (@(0..($script:feedRows.Count - 1)) | Where-Object { $_ -ne $i }))
})
$btnSaveFeeds.Add_Click({
    $grid.EndEdit()
    $feeds = @()
    for ($i = 0; $i -lt $grid.Rows.Count; $i++) {
        $row = $grid.Rows[$i]; $src = $script:feedRows[$i]
        $name = ([string]$row.Cells[1].Value).Trim(); $url = ([string]$row.Cells[3].Value).Trim()
        if (-not $name -or $url -notmatch '^https?://') { Show-Error ("{0}번째 줄의 이름이나 주소가 비었거나 잘못됐습니다." -f ($i + 1)); return }
        $f = [ordered]@{ id = $src.id; name = $name; enabled = [bool]$row.Cells[0].Value; type = $src.type; url = $url }
        if ($src.PSObject.Properties['perDay']) { $f.perDay = $src.perDay }
        $feeds += $f
    }
    if (-not @($feeds | Where-Object { $_.enabled }).Count) { Show-Error '사용하는 피드가 하나도 없습니다. 하나 이상 체크하세요.'; return }
    $cfg = [ordered]@{ backfillDays = [int]$numBack.Value; retentionDays = [int]$numKeep.Value; model = [string]$cmbModel.SelectedItem; digest = $chkDigest.Checked; feeds = $feeds }
    Save-Text $FeedsPath ($cfg | ConvertTo-Json -Depth 5)
    Update-FeedsTab
    Show-Info '수집 항목을 저장했습니다. 다음 실행부터 적용됩니다.'
})
$btnUndoFeeds.Add_Click({ Update-FeedsTab })

# ======================================================================
# 4. GitHub 게시
# ======================================================================
New-Ctl 'Label' '실행할 때마다 바뀐 게시판 데이터를 GitHub 저장소에 올리고, GitHub Pages가 사이트에 반영합니다.' 20 16 820 24 $tGit | Out-Null
$gGit = New-Ctl 'GroupBox' '게시 정보' 20 50 820 210 $tGit
New-Ctl 'Label' '저장소' 16 32 110 24 $gGit | Out-Null
$lnkRepo = New-Ctl 'LinkLabel' $RepoUrl 130 32 600 24 $gGit; $lnkRepo.Add_LinkClicked({ Open-Url $RepoUrl })
New-Ctl 'Label' '사이트' 16 62 110 24 $gGit | Out-Null
$lnkSite = New-Ctl 'LinkLabel' $SiteUrl 130 62 600 24 $gGit; $lnkSite.Add_LinkClicked({ Open-Url $SiteUrl })
New-Ctl 'Label' '마지막 게시' 16 92 110 24 $gGit | Out-Null
$lblLastPush = New-Ctl 'Label' '' 130 92 680 24 $gGit
New-Ctl 'Label' '올릴 내용' 16 122 110 24 $gGit | Out-Null
$lblAhead = New-Ctl 'Label' '' 130 122 680 24 $gGit
New-Ctl 'Label' '연결 상태' 16 152 110 24 $gGit | Out-Null
$lblConn = New-Ctl 'Label' '[연결 확인]을 누르면 확인합니다.' 130 152 680 44 $gGit

$btnConn = New-Btn '연결 확인' 20 274 120 $tGit $null
$btnPush = New-Btn '지금 게시' 150 274 120 $tGit $null
New-Btn '사이트 열기' 280 274 120 $tGit { Open-Url $SiteUrl } | Out-Null
New-Btn '저장소 열기' 410 274 120 $tGit { Open-Url $RepoUrl } | Out-Null
New-Btn '새로고침' 540 274 120 $tGit { Update-GitTab } | Out-Null
New-Ctl 'Label' ("※ [지금 게시]는 이 PC에 저장돼 있지만 아직 올리지 않은 커밋만 올립니다. 새로 수집하려면 '2. 수동 실행'을 쓰세요.`r`n" +
    "※ 올리기에는 이 저장소에만 쓸 수 있는 배포 키(%USERPROFILE%\.ssh)를 씁니다.") 20 318 820 48 $tGit | Out-Null

function Update-GitTab {
    $l = Invoke-Git @('log', '-1', '--format=%ci  ·  %s', 'origin/main')
    $lblLastPush.Text = $(if ($l.Code -eq 0 -and $l.Out) { $l.Out -replace ' \+0900', '' } else { '정보 없음' })
    $a = Invoke-Git @('rev-list', '--count', 'origin/main..main')
    $d = Invoke-Git @('status', '--porcelain')
    $txt = if ($a.Code -ne 0) { '확인하지 못함' } elseif ([int]$a.Out -gt 0) { "올리지 않은 커밋 $($a.Out)개" } else { '없음 (모두 게시됨)' }
    $changed = @($d.Out -split "`r`n" | Where-Object { $_ }).Count
    if ($changed) { $txt += " · 커밋하지 않은 파일 ${changed}개 (프로그램·설정 파일 변경)" }
    $lblAhead.Text = $txt
    $btnPush.Enabled = ($a.Code -eq 0 -and [int]$a.Out -gt 0)
}
$btnConn.Add_Click({
    $form.Cursor = 'WaitCursor'
    $r = Invoke-Git @('ls-remote', 'origin', 'refs/heads/main')
    $form.Cursor = 'Default'
    if ($r.Code -eq 0) {
        $remote = ($r.Out -split '\s+')[0]; $local = (Invoke-Git @('rev-parse', 'main')).Out
        $lblConn.Text = '정상 (배포 키로 접속됨). ' + $(if ($remote -eq $local) { 'GitHub와 이 PC의 내용이 같습니다.' } else { 'GitHub와 이 PC의 내용이 다릅니다. [새로고침] 후 확인하세요.' })
        $lblConn.ForeColor = 'DarkGreen'
        [void](Invoke-Git @('fetch', '-q', 'origin')); Update-GitTab
    } else { $lblConn.Text = '실패: ' + $r.Out; $lblConn.ForeColor = 'Firebrick' }
})
$btnPush.Add_Click({
    $form.Cursor = 'WaitCursor'
    $r = Invoke-Git @('push', '-q', 'origin', 'main')
    $form.Cursor = 'Default'
    if ($r.Code -eq 0) { Show-Info '게시했습니다. 사이트에는 1분쯤 뒤에 반영됩니다.' } else { Show-Error ("게시하지 못했습니다.`r`n" + $r.Out) }
    Update-GitTab
})

# ======================================================================
# 5. 기타
# ======================================================================
New-Ctl 'Label' '실행 기록' 20 14 84 24 $tEtc | Out-Null
$cmbLog = New-Ctl 'ComboBox' $null 110 11 190 26 $tEtc; $cmbLog.DropDownStyle = 'DropDownList'
New-Ctl 'Label' '빨간 줄은 실패한 단계입니다.' 316 14 300 24 $tEtc | Out-Null
$rtLog = New-Object Windows.Forms.RichTextBox
$rtLog.Location = New-Object Drawing.Point(20, 44); $rtLog.Size = New-Object Drawing.Size(820, 300)
$rtLog.Font = $Font; $rtLog.ReadOnly = $true; $rtLog.BackColor = [Drawing.Color]::FromArgb(246, 248, 251)
$tEtc.Controls.Add($rtLog)
function Update-LogList {
    $cmbLog.Items.Clear()
    $files = Get-ChildItem (Join-Path $Root 'logs') -Filter '*.log' -ErrorAction SilentlyContinue | Sort-Object Name -Descending
    foreach ($f in $files) { [void]$cmbLog.Items.Add($f.BaseName) }
    if ($cmbLog.Items.Count) { $cmbLog.SelectedIndex = 0 } else { $rtLog.Text = '실행 기록이 없습니다.' }
}
$cmbLog.Add_SelectedIndexChanged({
    $p = Join-Path $Root ('logs\{0}.log' -f $cmbLog.SelectedItem)
    $rtLog.Clear()
    foreach ($line in ([IO.File]::ReadAllText($p, $Utf8) -split "`r?`n")) {
        if (-not $line) { continue }
        $rtLog.SelectionColor = $(if ($line -match '실패|오류|error|fatal') { [Drawing.Color]::Firebrick } elseif ($line -match '푸시 완료|게시 완료') { [Drawing.Color]::DarkGreen } else { [Drawing.Color]::Black })
        $rtLog.AppendText($line + "`n")
    }
    $rtLog.SelectionStart = $rtLog.TextLength; $rtLog.ScrollToCaret()
})

$gTools = New-Ctl 'GroupBox' '도구' 20 354 820 118 $tEtc
New-Btn '미리보기 (이 PC)' 14 28 150 $gTools { Start-Process (Join-Path $Root 'index.html') } | Out-Null
New-Btn '작업 폴더 열기' 174 28 150 $gTools { Start-Process explorer.exe $Root } | Out-Null
New-Btn '사용 설명서' 334 28 150 $gTools { Start-Process notepad.exe (Join-Path $Root 'README.md') } | Out-Null
New-Btn '바탕화면 바로가기' 494 28 160 $gTools {
    $lnk = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Daily Security Issue 관리.lnk'
    $ws = New-Object -ComObject WScript.Shell; $sc = $ws.CreateShortcut($lnk)
    $sc.TargetPath = 'powershell.exe'
    $sc.Arguments = '-STA -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "{0}"' -f (Join-Path $Root 'manager.ps1')
    $sc.WorkingDirectory = $Root; $sc.WindowStyle = 7; $sc.IconLocation = "$env:SystemRoot\System32\shell32.dll,13"
    $sc.Save(); Show-Info "바탕화면에 바로가기를 만들었습니다.`r`n$lnk"
} | Out-Null
New-Btn '설정 백업' 14 70 150 $gTools {
    $dir = Join-Path $Root 'backup'; New-Item -ItemType Directory -Force $dir | Out-Null
    $s = Get-Schedule
    $b = [ordered]@{ savedAt = (Get-KstNow).ToString('yyyy-MM-dd HH:mm:ss'); feeds = (Read-Json $FeedsPath)
        schedule = $(if ($s) { [ordered]@{ at = $s.Time; days = @($s.Days); enabled = $s.Enabled } } else { $null }) }
    $p = Join-Path $dir ('{0:yyyy-MM-dd_HHmmss}.json' -f (Get-KstNow))
    Save-Text $p ($b | ConvertTo-Json -Depth 6)
    Show-Info "수집 항목과 자동 실행 설정을 백업했습니다.`r`n$p"
} | Out-Null
New-Btn '설정 복원' 174 70 150 $gTools {
    $dlg = New-Object Windows.Forms.OpenFileDialog
    $dlg.InitialDirectory = Join-Path $Root 'backup'; $dlg.Filter = '설정 백업 (*.json)|*.json'
    if ($dlg.ShowDialog() -ne 'OK') { return }
    try {
        $b = [IO.File]::ReadAllText($dlg.FileName, $Utf8) | ConvertFrom-Json
        if (-not $b.feeds -or -not $b.feeds.feeds) { throw '설정 백업 파일이 아닙니다.' }
        if (-not (Confirm-Ask ("{0}에 백업한 설정으로 되돌릴까요? 지금 설정은 덮어씁니다." -f $b.savedAt))) { return }
        Save-Text $FeedsPath ($b.feeds | ConvertTo-Json -Depth 5)
        if ($b.schedule) {
            & (Join-Path $Root 'setup-task.ps1') -At $b.schedule.at -Days @($b.schedule.days) | Out-Null
            if (-not $b.schedule.enabled) { Disable-ScheduledTask -TaskName $TaskName | Out-Null }
        }
        Update-FeedsTab; Update-AutoTab; Show-Info '설정을 되돌렸습니다.'
    } catch { Show-Error ("복원하지 못했습니다.`r`n" + $_.Exception.Message) }
} | Out-Null

# ---------- 시작 ----------
$tabs.Add_SelectedIndexChanged({
    switch ($tabs.SelectedTab) {
        $tAuto { Update-AutoTab }
        $tGit { Update-GitTab }
        $tEtc { Update-LogList }
    }
})
Update-AutoTab; Update-FeedsTab; Update-GitTab; Update-LogList

if ($Shot) {
    New-Item -ItemType Directory -Force $Shot | Out-Null
    $form.TopMost = $true; $form.Show()
    for ($i = 0; $i -lt $tabs.TabPages.Count; $i++) {
        $tabs.SelectedIndex = $i; [Windows.Forms.Application]::DoEvents(); $form.Refresh(); Start-Sleep -Milliseconds 400; [Windows.Forms.Application]::DoEvents()
        # 화면에 그려진 그대로 캡처한다(RichTextBox는 DrawToBitmap으로 그려지지 않음).
        # 창 바깥 그림자 여백(좌우·아래 약 7px)은 잘라낸다.
        $bmp = New-Object Drawing.Bitmap(($form.Width - 16), ($form.Height - 8))
        $g = [Drawing.Graphics]::FromImage($bmp); $g.CopyFromScreen($form.Left + 8, $form.Top, 0, 0, $bmp.Size); $g.Dispose()
        $bmp.Save((Join-Path $Shot ("tab{0}.png" -f ($i + 1))), [Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
    }
    $form.Close(); return
}
[void]$form.ShowDialog()
