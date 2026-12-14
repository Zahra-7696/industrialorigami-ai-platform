param(
    [string]$Branch = "feature/local-staff-runtime"
)

$ErrorActionPreference = "Stop"
$InstallRoot = Join-Path $env:LOCALAPPDATA "IndustrialOrigami\IOAI-MultiAgent-KnowledgeHub"

function Refresh-Path {
    $machine = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
    $user = [System.Environment]::GetEnvironmentVariable("Path", "User")
    $env:Path = "$machine;$user"
}

function Has-Command([string]$Name) {
    return $null -ne (Get-Command $Name -ErrorAction SilentlyContinue)
}

function Install-WingetPackage([string]$Id, [string]$Label) {
    if (-not (Has-Command "winget")) {
        throw "Windows Package Manager (winget) is required. Install App Installer from Microsoft Store, then run this command again."
    }
    Write-Host "Installing $Label..." -ForegroundColor Cyan
    winget install --id $Id -e --accept-package-agreements --accept-source-agreements
    Refresh-Path
}

Write-Host "Industrial Origami KnowledgeHub - first-time staff bootstrap" -ForegroundColor Cyan
Write-Host "Private local install folder: $InstallRoot"
Write-Host ""

if (-not (Has-Command "git")) { Install-WingetPackage "Git.Git" "Git" }
if (-not (Has-Command "gh")) { Install-WingetPackage "GitHub.cli" "GitHub CLI" }
if (-not (Has-Command "py")) { Install-WingetPackage "Python.Python.3.11" "Python 3.11" }
if (-not (Has-Command "node")) { Install-WingetPackage "OpenJS.NodeJS.LTS" "Node.js LTS" }

if (-not (Has-Command "ollama")) {
    Write-Host "Installing Ollama from ollama.com..." -ForegroundColor Cyan
    irm https://ollama.com/install.ps1 | iex
    Refresh-Path
}

if (-not (Has-Command "gh")) {
    throw "GitHub CLI is not available after installation. Close PowerShell, reopen it, and rerun the bootstrap command."
}

gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Sign in to GitHub with your authorised Industrial Origami account." -ForegroundColor Yellow
    gh auth login --web
}

gh auth setup-git

$parent = Split-Path -Parent $InstallRoot
New-Item -ItemType Directory -Force $parent | Out-Null

if (-not (Test-Path (Join-Path $InstallRoot ".git"))) {
    Write-Host "Cloning the private KnowledgeHub repository..." -ForegroundColor Cyan
    gh repo clone Zahra-7696/IOAI-MultiAgent-KnowledgeHub $InstallRoot -- --branch $Branch
}

Set-Location $InstallRoot
git fetch origin
git checkout $Branch
git pull --ff-only origin $Branch

Write-Host "Running the KnowledgeHub local installer..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File ".\scripts\install_staff_hub.ps1"
