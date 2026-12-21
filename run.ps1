# Daily Security Issue: 공개 보안 피드를 모아 요약하고 data/news.js를 갱신해 GitHub에 올린다.
# 사용: powershell -ExecutionPolicy Bypass -File run.ps1 [-NoPush] [-ClaudePath 경로]
param([switch]$NoPush, [string]$ClaudePath)

$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Utf8 = New-Object Text.UTF8Encoding($false)
$Kst = [TimeZoneInfo]::FindSystemTimeZoneById('Korea Standard Time')
$Now = [TimeZoneInfo]::ConvertTime([DateTimeOffset]::UtcNow, $Kst)
$Today = $Now.Date

foreach ($d in 'logs', 'state', 'data') { New-Item -ItemType Directory -Force (Join-Path $Root $d) | Out-Null }
$LogFile = Join-Path $Root ("logs\{0:yyyy-MM-dd}.log" -f $Now)
function Write-Log($msg) {
    $line = "[{0:HH:mm:ss}] {1}" -f [TimeZoneInfo]::ConvertTime([DateTimeOffset]::UtcNow, $Kst), $msg
    Write-Host $line
    [IO.File]::AppendAllText($LogFile, $line + "`r`n", $Utf8)
}
function Read-Json($path, $default) {
    if (Test-Path $path) { return [IO.File]::ReadAllText($path, $Utf8) | ConvertFrom-Json }
    return $default
}
function Save-Text($path, $text) { [IO.File]::WriteAllText($path, $text, $Utf8) }
function Get-Text($url) {
    $wc = New-Object Net.WebClient
    $wc.Headers.Add('User-Agent', 'Mozilla/5.0 (DailySecurityIssue)')
    return [Text.Encoding]::UTF8.GetString($wc.DownloadData($url))
}
function Get-Plain($html, $max) {
    $t = [Net.WebUtility]::HtmlDecode(($html -replace '<[^>]+>', ' ')) -replace '\s+', ' '
    $t = $t.Trim()
    if ($t.Length -gt $max) { $t = $t.Substring(0, $max) }
    return $t
}
function Get-Node($item, $name) {
    $n = $item.SelectSingleNode($name)
    if ($n) { return $n.InnerText.Trim() } else { return '' }
}
function ConvertTo-KstDate($text) {
    $text = $text.Trim()
    $formats = 'yyyy-MM-dd', 'ddd, dd MMM yyyy HH:mm:ss zzz', 'ddd, dd MMM yy HH:mm:ss zzz', 'ddd, d MMM yyyy HH:mm:ss zzz'
    $text = $text -replace '([+-]\d{2})(\d{2})$', '$1:$2'
    $dto = [DateTimeOffset]::ParseExact($text, [string[]]$formats, [Globalization.CultureInfo]::InvariantCulture, 'AssumeUniversal')
    if ($text -match '^\d{4}-\d{2}-\d{2}$') { return $text }
    return [TimeZoneInfo]::ConvertTime($dto, $Kst).ToString('yyyy-MM-dd')
}
function New-Item2($feed, $title, $link, $date, $desc) {
    [pscustomobject]@{ id = $link; src = $feed.id; srcName = $feed.name; titleOrig = $title; title = $title; link = $link
                       date = $date; tag = ''; points = @(); implication = ''; summary = ''; status = 'new'; due = ''; ransomware = $false; desc = $desc }
}

# 동시 실행 방지: 잠금 파일을 독점으로 연다. 프로세스가 끝나면 Windows가 잠금을 풀어 준다.
$lockPath = Join-Path $Root 'state\run.lock'
try { $lock = [IO.File]::Open($lockPath, 'OpenOrCreate', 'ReadWrite', 'None') }
catch { Write-Log '다른 실행이 진행 중이라 이번 실행은 건너뜀'; exit 0 }
$lastRunPath = Join-Path $Root 'state\last-run.json'
$run = [ordered]@{ start = $Now.ToString('yyyy-MM-dd HH:mm:ss'); end = ''; result = 'running'; newItems = 0; failedFeeds = @(); publish = ''; message = '' }
Save-Text $lastRunPath ($run | ConvertTo-Json)

try {
Write-Log "시작"
$config = Read-Json (Join-Path $Root 'feeds.json') $null
$newsPath = Join-Path $Root 'data\news.js'
$data = if (Test-Path $newsPath) { ([IO.File]::ReadAllText($newsPath, $Utf8) -replace '^\s*window\.NEWS\s*=\s*', '' -replace ';\s*$', '') | ConvertFrom-Json } else { $null }
$items = New-Object Collections.ArrayList
if ($data) { foreach ($i in $data.items) { [void]$items.Add($i) } }
$statePath = Join-Path $Root 'state\state.json'
$state = Read-Json $statePath ([pscustomobject]@{ rejected = @(); pending = @() })
$rejected = New-Object 'Collections.Generic.HashSet[string]'
foreach ($r in $state.rejected) { [void]$rejected.Add($r) }
$known = New-Object 'Collections.Generic.HashSet[string]'
foreach ($i in $items) { [void]$known.Add($i.id) }

$cutoffNew = $Today.AddDays(-$config.backfillDays).ToString('yyyy-MM-dd')
$cutoffKeep = $Today.AddDays(-$config.retentionDays).ToString('yyyy-MM-dd')

# 이전 실행에서 요약하지 못한 항목: 원문 설명이 state에 남아 있다.
$pending = New-Object Collections.ArrayList
foreach ($p in $state.pending) {
    $match = $items | Where-Object { $_.id -eq $p.id } | Select-Object -First 1
    if ($match) { $match | Add-Member -NotePropertyName desc -NotePropertyValue $p.desc -Force; [void]$pending.Add($match) }
}
$candidates = New-Object Collections.ArrayList   # 보안뉴스 후보
$failedFeeds = @()

foreach ($feed in $config.feeds) {
    if ($feed.PSObject.Properties['enabled'] -and -not $feed.enabled) { Write-Log ("{0}: 사용 안 함 (건너뜀)" -f $feed.name); continue }
    try {
        $found = 0
        switch ($feed.type) {
            'kisa' {
                $xml = [xml](Get-Text $feed.url)
                foreach ($it in $xml.rss.channel.item) {
                    $link = Get-Node $it 'link'; $date = ConvertTo-KstDate (Get-Node $it 'pubDate')
                    if ($known.Contains($link) -or $date -lt $cutoffNew) { continue }
                    $desc = ''
                    try {
                        $html = Get-Text $link
                        $s = $html.IndexOf('class="content_html"')
                        if ($s -gt 0) { $desc = Get-Plain $html.Substring($s, [Math]::Min(12000, $html.Length - $s)) 1500 }
                    } catch { Write-Log ("{0}: 상세 페이지 실패 - {1}" -f $feed.name, $link) }
                    [void]$pending.Add((New-Item2 $feed (Get-Node $it 'title') $link $date $desc)); $found++
                    Start-Sleep -Milliseconds 500
                }
            }
            'cisa' {
                $xml = [xml](Get-Text $feed.url)
                foreach ($it in $xml.rss.channel.item) {
                    $title = Get-Node $it 'title'
                    if ($title -match 'Known Exploited Vulnerabilit') { continue }   # KEV 피드와 겹침
                    $link = Get-Node $it 'link'; $date = ConvertTo-KstDate (Get-Node $it 'pubDate')
                    if ($known.Contains($link) -or $date -lt $cutoffNew) { continue }
                    [void]$pending.Add((New-Item2 $feed $title $link $date (Get-Plain (Get-Node $it 'description') 1500))); $found++
                }
            }
            'kev' {
                $kev = (Get-Text $feed.url) | ConvertFrom-Json
                foreach ($v in $kev.vulnerabilities) {
                    $link = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=' + $v.cveID
                    if ($known.Contains($link) -or $v.dateAdded -lt $cutoffNew) { continue }
                    $x = New-Item2 $feed ("{0}: {1}" -f $v.cveID, $v.vulnerabilityName) $link $v.dateAdded $v.shortDescription
                    $x.due = $v.dueDate; $x.ransomware = ($v.knownRansomwareCampaignUse -eq 'Known')
                    [void]$pending.Add($x); $found++
                }
            }
            'news' {
                $xml = [xml](Get-Text $feed.url)
                foreach ($it in $xml.rss.channel.item) {
                    $link = Get-Node $it 'link'; $date = ConvertTo-KstDate (Get-Node $it 'pubDate')
                    if ($known.Contains($link) -or $rejected.Contains($link) -or $date -lt $Today.AddDays(-1).ToString('yyyy-MM-dd')) { continue }
                    [void]$candidates.Add((New-Item2 $feed (Get-Node $it 'title') $link $date (Get-Plain (Get-Node $it 'description') 800))); $found++
                }
            }
        }
        Write-Log ("{0}: 새 항목 {1}건" -f $feed.name, $found)
        $run.newItems += $found
    } catch {
        $failedFeeds += $feed.name
        Write-Log ("{0}: 실패 - {1}" -f $feed.name, $_.Exception.Message)
    }
}

# 보안뉴스는 날짜별로 남은 자리만큼만 고른다.
$perDay = ($config.feeds | Where-Object { $_.type -eq 'news' }).perDay
$slots = @{}
foreach ($c in $candidates) {
    if (-not $slots.ContainsKey($c.date)) {
        $slots[$c.date] = $perDay - @($items | Where-Object { $_.src -eq 'boannews' -and $_.date -eq $c.date }).Count
    }
}
$candidates = @($candidates | Where-Object { $slots[$_.date] -gt 0 })

function Find-Claude {
    if ($ClaudePath) { return $ClaudePath }
    $ext = Join-Path $env:USERPROFILE '.vscode\extensions'
    $dirs = Get-ChildItem $ext -Directory -Filter 'anthropic.claude-code-*-win32-x64' -ErrorAction SilentlyContinue |
        Sort-Object { try { [version](($_.Name -split '-')[2]) } catch { [version]'0.0' } } -Descending
    foreach ($d in $dirs) { $p = Join-Path $d.FullName 'resources\native-binary\claude.exe'; if (Test-Path $p) { return $p } }
    $cmd = Get-Command claude -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    throw 'claude.exe를 찾지 못했습니다.'
}
# Claude Code를 한 번 부른다. 도구와 MCP를 모두 끄고 표준입력으로 규칙과 자료만 넘긴다.
# $open, $close: 결과에서 꺼낼 JSON의 시작·끝 문자 ('[' ']' 또는 '{' '}')
function Invoke-Claude($promptFile, $payload, $open, $close) {
    $exe = Find-Claude
    $prompt = [IO.File]::ReadAllText((Join-Path $Root $promptFile), $Utf8) + "`n`n" + $payload
    $in = Join-Path $Root 'state\claude-in.txt'; $out = Join-Path $Root 'state\claude-out.txt'; $err = Join-Path $Root 'state\claude-err.txt'
    Save-Text $in $prompt
    $cliArgs = '-p --tools "" --strict-mcp-config --no-session-persistence --output-format text --model ' + $config.model
    $proc = Start-Process -FilePath $exe -ArgumentList $cliArgs -RedirectStandardInput $in -RedirectStandardOutput $out -RedirectStandardError $err `
        -WorkingDirectory (Join-Path $Root 'state') -NoNewWindow -PassThru
    $null = $proc.Handle   # 핸들을 잡아 두어야 끝난 뒤 ExitCode를 읽을 수 있다.
    if (-not $proc.WaitForExit(600000)) { $proc.Kill(); throw '요약 시간 초과' }
    $proc.WaitForExit()
    $text = [IO.File]::ReadAllText($out, $Utf8)
    if ($proc.ExitCode -ne 0) { throw ("claude 종료 코드 {0}: {1}" -f $proc.ExitCode, [IO.File]::ReadAllText($err, $Utf8)) }
    $s = $text.IndexOf($open); $e = $text.LastIndexOf($close)
    if ($s -lt 0 -or $e -lt $s) { throw '결과에서 JSON을 찾지 못했습니다.' }
    return ($text.Substring($s, $e - $s + 1) | ConvertFrom-Json)
}
# 묶음 하나를 요약하고 결과를 각 항목의 result에 붙인다.
function Invoke-Summary($batch, $batchSlots) {
    $map = @{}; $n = 0
    $list = foreach ($b in $batch) {
        $n++; $map["i$n"] = $b
        [ordered]@{ key = "i$n"; kind = $(if ($b.src -eq 'boannews') { 'news' } else { 'notice' }); source = $b.srcName; date = $b.date; title = $b.titleOrig; text = $b.desc }
    }
    $payload = [ordered]@{ slots = $batchSlots; items = @($list) } | ConvertTo-Json -Depth 5
    $result = Invoke-Claude 'summarize-prompt.txt' $payload '[' ']'
    foreach ($r in $result) { if ($map.ContainsKey($r.key)) { $map[$r.key] | Add-Member -NotePropertyName result -NotePropertyValue $r -Force } }
}
function Set-Result($item, $r) {
    $item.tag = $r.tag; $item.title = $r.title; $item.points = @($r.points); $item.implication = $r.implication
    $item.summary = (@($r.points) -join ' '); $item.status = 'ok'
}
function Test-Result($r) { return ($r -and @($r.points).Count -ge 1 -and $r.title) }

$work = @($pending) + @($candidates)
$summaryOk = $true
if ($work.Count) {
    for ($i = 0; $i -lt $work.Count; $i += 20) {
        $batch = $work[$i..([Math]::Min($i + 19, $work.Count - 1))]
        $batchSlots = @{}
        foreach ($b in $batch) { if ($b.src -eq 'boannews') { $batchSlots[$b.date] = $slots[$b.date] } }
        try { Invoke-Summary $batch $batchSlots; Write-Log ("요약 {0}~{1}번 완료" -f ($i + 1), ($i + $batch.Count)) }
        catch { $summaryOk = $false; Write-Log ("요약 실패 - {0}" -f $_.Exception.Message) }
    }
}

$newPending = @()
$changedDates = New-Object 'Collections.Generic.HashSet[string]'
foreach ($d in $state.digestPending) { [void]$changedDates.Add($d) }
foreach ($p in $pending) {
    $r = $p.PSObject.Properties['result']
    if ($r -and (Test-Result $r.Value)) { Set-Result $p $r.Value; [void]$changedDates.Add($p.date) }
    else {
        # 공공기관 자료는 원문 설명을 잘라 임시로 싣고 다음 실행 때 다시 요약한다.
        if (-not $p.summary -or $p.status -ne 'ok') { $p.summary = $(if ($p.desc.Length -gt 160) { $p.desc.Substring(0, 160) + '…' } else { $p.desc }); $p.status = 'fallback' }
        $newPending += [pscustomobject]@{ id = $p.id; desc = $p.desc }
    }
    if (-not $known.Contains($p.id)) { [void]$items.Add($p); [void]$known.Add($p.id) }
}
# 보안뉴스는 저작권 때문에 요약된 기사만 싣는다. 고르지 않은 기사는 다시 보지 않는다.
foreach ($c in ($candidates | Sort-Object date)) {
    $r = $c.PSObject.Properties['result']
    if (-not $r) { continue }
    if ($r.Value.pick -and (Test-Result $r.Value) -and $slots[$c.date] -gt 0) {
        Set-Result $c $r.Value; $slots[$c.date]--
        [void]$items.Add($c); [void]$known.Add($c.id); [void]$changedDates.Add($c.date)
    } else { [void]$rejected.Add($c.id) }
}

# 새 글이 생긴 날짜의 "금일 보안 동향 종합"을 다시 만든다. 실패하면 다음 실행 때 다시 시도한다.
$digests = [ordered]@{}
if ($data -and $data.digests) { foreach ($pr in $data.digests.PSObject.Properties) { if ($pr.Name -ge $cutoffKeep) { $digests[$pr.Name] = $pr.Value } } }
$digestPending = @()
$digestOn = -not ($config.PSObject.Properties['digest'] -and -not $config.digest)
if (-not $digestOn) { Write-Log '금일 보안 동향: 사용 안 함 (건너뜀)' }
foreach ($d in ($changedDates | Where-Object { $digestOn -and $_ -ge $cutoffNew } | Sort-Object)) {
    $dayItems = @($items | Where-Object { $_.date -eq $d -and $_.status -eq 'ok' } | ForEach-Object {
        [ordered]@{ source = $_.srcName; tag = $_.tag; title = $_.title; points = @($_.points); implication = $_.implication } })
    if (-not $dayItems.Count) { continue }
    try {
        $g = Invoke-Claude 'digest-prompt.txt' ([ordered]@{ date = $d; items = $dayItems } | ConvertTo-Json -Depth 5) '{' '}'
        if (@($g.trends).Count -lt 1 -or @($g.checks).Count -lt 1) { throw '항목이 비어 있습니다.' }
        $digests[$d] = [ordered]@{ trends = @($g.trends); checks = @($g.checks); isms = @($g.isms); count = $dayItems.Count }
        Write-Log ("동향 종합 {0} 완료 ({1}건 기준)" -f $d, $dayItems.Count)
    } catch { $digestPending += $d; Write-Log ("동향 종합 {0} 실패 - {1}" -f $d, $_.Exception.Message) }
}

# 오래된 항목을 지우고 공개 파일에 필요 없는 필드를 뺀다.
$keep = @($items | Where-Object { $_.date -ge $cutoffKeep } | Sort-Object @{ e = 'date'; Descending = $true }, @{ e = 'src' } |
    Select-Object id, src, srcName, tag, title, titleOrig, link, date, points, implication, summary, status, due, ransomware)
$out = [ordered]@{ updated = $Now.ToString('yyyy-MM-dd HH:mm'); failedFeeds = @($failedFeeds); digests = $digests; items = $keep }
Save-Text $newsPath ('window.NEWS = ' + ($out | ConvertTo-Json -Depth 6) + ';')
$state = [ordered]@{ rejected = @($rejected | Select-Object -Last 2000); pending = @($newPending); digestPending = @($digestPending) }
Save-Text $statePath ($state | ConvertTo-Json -Depth 5)
Write-Log ("저장: 전체 {0}건, 요약 대기 {1}건" -f $keep.Count, $newPending.Count)

if (-not $NoPush) {
    Push-Location $Root
    try {
        git add data/news.js 2>&1 | Out-Null
        if (git status --porcelain data/news.js) {
            git commit -q -m ("데이터 갱신 {0}" -f $Now.ToString('yyyy-MM-dd HH:mm')) 2>&1 | ForEach-Object { Write-Log $_ }
            git push -q origin main 2>&1 | ForEach-Object { Write-Log $_ }
            if ($LASTEXITCODE -ne 0) { throw "git push 실패 (코드 $LASTEXITCODE)" }
            Write-Log '푸시 완료'; $run.publish = '게시 완료'
        } else { Write-Log '바뀐 내용 없음'; $run.publish = '바뀐 내용 없음' }
    } finally { Pop-Location }
} else { $run.publish = '게시 안 함 (시험 실행)' }
$run.failedFeeds = @($failedFeeds)
$run.result = $(if ($failedFeeds.Count -or -not $summaryOk -or $digestPending.Count) { 'partial' } else { 'ok' })
Write-Log '끝'
} catch {
    $run.result = 'fail'; $run.message = $_.Exception.Message
    Write-Log ("실패 - {0}" -f $_.Exception.Message)
    $exitCode = 1
} finally {
    $run.end = [TimeZoneInfo]::ConvertTime([DateTimeOffset]::UtcNow, $Kst).ToString('yyyy-MM-dd HH:mm:ss')
    Save-Text $lastRunPath ($run | ConvertTo-Json)
    $lock.Close()
}
if ($exitCode) { exit $exitCode }
