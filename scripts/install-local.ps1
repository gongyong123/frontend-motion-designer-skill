$ErrorActionPreference = "Stop"

$SkillName = "frontend-experience-designer"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Resolve-Path (Join-Path $ScriptDir "..")

if ($env:CODEX_HOME) {
  $CodexBase = $env:CODEX_HOME
} else {
  $CodexBase = Join-Path $HOME ".codex"
}

$Target = Join-Path $CodexBase "skills/$SkillName"

if (-not (Test-Path (Join-Path $RepoRoot "SKILL.md"))) {
  Write-Error "SKILL.md not found. Run this script from the skill repository."
  exit 1
}

New-Item -ItemType Directory -Force -Path $Target | Out-Null

Remove-Item -Recurse -Force -ErrorAction SilentlyContinue (Join-Path $Target "agents")
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue (Join-Path $Target "references")

Copy-Item -Force (Join-Path $RepoRoot "SKILL.md") $Target
Copy-Item -Recurse -Force (Join-Path $RepoRoot "agents") $Target
Copy-Item -Recurse -Force (Join-Path $RepoRoot "references") $Target

Write-Host ""
Write-Host "Installed $SkillName to $Target"
Write-Host "Restart Codex to load the updated skill."
