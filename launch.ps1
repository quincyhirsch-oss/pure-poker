# Pure Poker Website launcher
# Starts the local Vite dev server (if not already running), opens the app in a
# clean Chrome window, and shuts the server down when you close the window.

$ErrorActionPreference = 'SilentlyContinue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$port = 5174
$url  = "http://localhost:$port"

function Test-Up {
  try { Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 1 | Out-Null; return $true }
  catch { return $false }
}

# --- Start the dev server only if it isn't already up ---
$startedServer = $false
$serverProc = $null
if (-not (Test-Up)) {
  $serverProc = Start-Process $env:ComSpec `
    -ArgumentList '/c', 'npm', 'run', 'dev', '--', '--port', "$port", '--strictPort' `
    -WorkingDirectory $root -WindowStyle Hidden -PassThru
  $startedServer = $true
  for ($i = 0; $i -lt 160; $i++) { if (Test-Up) { break }; Start-Sleep -Milliseconds 250 }
}

# --- Locate Chrome ---
$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

$dataDir = "$env:LOCALAPPDATA\PurePokerSiteApp"

# --- Open the app and wait for the window to close ---
if ($chrome) {
  Start-Process $chrome -ArgumentList @(
    "--app=$url",
    "--user-data-dir=`"$dataDir`"",
    "--window-size=1360,900",
    "--no-first-run",
    "--no-default-browser-check"
  ) -Wait
} else {
  # No Chrome: fall back to default browser. We can't detect when it closes,
  # so the server keeps running until you stop it or restart the machine.
  Start-Process $url
  return
}

# --- Window closed: stop the server (and its child node/vite) if we started it ---
if ($startedServer -and $serverProc) {
  & taskkill.exe /PID $serverProc.Id /T /F | Out-Null
}

