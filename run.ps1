$ErrorActionPreference = "Stop"

function Run-Step([string]$Title, [scriptblock]$Action) {
  Write-Host ""
  Write-Host "==> $Title"
  & $Action
}

function Ensure-Npm {
  try {
    $null = Get-Command npm -ErrorAction Stop
  } catch {
    throw "npm is not available in PATH. Please install Node.js (which includes npm) and try again."
  }
}

function Npm-Install([string]$Dir) {
  if (!(Test-Path -LiteralPath $Dir)) {
    throw "Directory not found: $Dir"
  }

  Push-Location $Dir
  try {
    if (Test-Path -LiteralPath (Join-Path $Dir "package-lock.json")) {
      # Prefer npm ci for reproducible installs; fall back if it fails (e.g. older lockfile)
      npm ci | Out-Host
      if ($LASTEXITCODE -ne 0) {
        Write-Host "npm ci failed; falling back to npm install..."
        npm install | Out-Host
      }
    } else {
      npm install | Out-Host
    }
  } finally {
    Pop-Location
  }
}

function Npm-Run([string]$Dir, [string]$Script) {
  Push-Location $Dir
  try {
    npm run $Script | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "npm run $Script failed in $Dir" }
  } finally {
    Pop-Location
  }
}

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

Run-Step "Checking prerequisites" { Ensure-Npm }

Run-Step "Installing root dependencies" { Npm-Install $Root }
Run-Step "Installing backend dependencies" { Npm-Install (Join-Path $Root "backend") }
Run-Step "Installing frontend dependencies" { Npm-Install (Join-Path $Root "frontend") }

Run-Step "Starting frontend + backend" { Npm-Run $Root "start" }

