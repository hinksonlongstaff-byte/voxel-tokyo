param(
    [ValidateSet("sync", "verify", "deploy", "all")]
    [string]$Action = "all",
    [string]$ApiKey = $env:INSTABOX_API_KEY,
    [string]$MachineId = $env:INSTABOX_MACHINE_ID,
    [string]$RemoteDir = "/data/home/voxel-tokyo",
    [int]$Port = 3001
)

$ErrorActionPreference = "Stop"

if (-not $ApiKey) {
    throw "INSTABOX_API_KEY is required (pass -ApiKey or set `$env:INSTABOX_API_KEY)."
}
if (-not $MachineId) {
    throw "INSTABOX_MACHINE_ID is required (pass -MachineId or set `$env:INSTABOX_MACHINE_ID)."
}

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$BaseUrl = "https://api.instabox.sh/v1/machines/$MachineId"
$AuthHeaders = @{ "Authorization" = "Bearer $ApiKey" }

function Invoke-RemoteExec {
    param([string]$Cmd, [int]$TimeoutSeconds = 120)
    $headers = @{
        "Authorization" = "Bearer $ApiKey"
        "Content-Type"  = "application/json"
    }
    $body = @{ cmd = $Cmd; timeoutSeconds = $TimeoutSeconds } | ConvertTo-Json
    $res = Invoke-RestMethod -Uri "$BaseUrl/exec" -Headers $headers -Method Post -Body $body
    if ($res.stdout) { Write-Output $res.stdout }
    if ($res.stderr) { Write-Output "[STDERR] $($res.stderr)" }
    if ($res.exitCode -ne 0) {
        throw "Remote command failed with exit code $($res.exitCode)"
    }
    return $res
}

function Sync-ToCloud {
    Write-Output ">>> [1/3] Packing local source and uploading to InstaBox ($RemoteDir)..."
    $tmpTar = Join-Path $env:TEMP "voxel-tokyo-sync.tar.gz"
    if (Test-Path $tmpTar) { Remove-Item $tmpTar -Force }

    Push-Location $ProjectRoot
    try {
        & tar.exe -czf $tmpTar `
            --exclude=".git" `
            --exclude="node_modules" `
            --exclude="dist" `
            --exclude="data" `
            --exclude="*.log" `
            --exclude=".env" `
            .
        if ($LASTEXITCODE -ne 0) { throw "tar failed with exit code $LASTEXITCODE" }
    } finally {
        Pop-Location
    }

    $uploadUri = "$BaseUrl/files?path=/tmp/voxel-tokyo-sync.tar.gz&parents=true"
    $uploadHeaders = @{
        "Authorization" = "Bearer $ApiKey"
        "Content-Type"  = "application/octet-stream"
    }
    Invoke-RestMethod -Uri $uploadUri -Headers $uploadHeaders -Method Put -InFile $tmpTar | Out-Null
    Remove-Item $tmpTar -Force

    $extractCmd = @"
set -e
mkdir -p "$RemoteDir"
# Preserve node_modules and data while syncing fresh source
find "$RemoteDir" -mindepth 1 -maxdepth 1 ! -name node_modules ! -name data ! -name .git -exec rm -rf {} +
tar -xzf /tmp/voxel-tokyo-sync.tar.gz -C "$RemoteDir"
rm -f /tmp/voxel-tokyo-sync.tar.gz
ls -la "$RemoteDir"
"@
    Invoke-RemoteExec -Cmd $extractCmd -TimeoutSeconds 30 | Out-Null
}

function Verify-OnCloud {
    Write-Output ">>> [2/3] Installing deps (if needed), typechecking, testing, and building on cloud..."
    $verifyCmd = @"
set -e
cd "$RemoteDir"
if [ ! -d node_modules ] || [ package.json -nt node_modules/.pkg_stamp ]; then
    npm install
    touch node_modules/.pkg_stamp
fi
echo "=== TYPECHECK ==="
npm run typecheck
echo "=== TEST ==="
npm test
echo "=== BUILD ==="
npm run build
"@
    Invoke-RemoteExec -Cmd $verifyCmd -TimeoutSeconds 180 | Out-Null
}

function Deploy-OnCloud {
    Write-Output ">>> [3/3] Starting production server on cloud port $Port and publishing HTTPS URL..."
    $deployCmd = @"
set -e
cd "$RemoteDir"
pkill -f "voxel-tokyo.*dist/server" 2>/dev/null || true
fuser -k $Port/tcp 2>/dev/null || true
PORT=$Port nohup node "$RemoteDir/dist/server/server/index.js" > /tmp/voxel-tokyo.log 2>&1 < /dev/null &
sleep 1.5
curl -sf "http://127.0.0.1:$Port/api/health"
echo ""
curl -sf -o /dev/null -w "GET / -> HTTP %{http_code}\n" "http://127.0.0.1:$Port/"
"@
    Invoke-RemoteExec -Cmd $deployCmd -TimeoutSeconds 30 | Out-Null

    $portHeaders = @{
        "Authorization" = "Bearer $ApiKey"
        "Content-Type"  = "application/json"
    }
    $portBody = @{ port = $Port; name = "voxel-tokyo"; access = "public" } | ConvertTo-Json
    $portRes = Invoke-RestMethod -Uri "$BaseUrl/ports" -Headers $portHeaders -Method Post -Body $portBody
    Write-Output "LIVE URL: $($portRes.url)"
}

if ($Action -in @("sync", "all")) { Sync-ToCloud }
if ($Action -in @("verify", "all")) { Verify-OnCloud }
if ($Action -in @("deploy", "all")) { Deploy-OnCloud }
