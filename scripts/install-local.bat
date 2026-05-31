@echo off
setlocal

set "SKILL_NAME=frontend-experience-designer"
set "SCRIPT_DIR=%~dp0"
set "REPO_ROOT=%SCRIPT_DIR%.."

if defined CODEX_HOME (
  set "CODEX_BASE=%CODEX_HOME%"
) else (
  set "CODEX_BASE=%USERPROFILE%\.codex"
)

set "TARGET=%CODEX_BASE%\skills\%SKILL_NAME%"

if not exist "%REPO_ROOT%\SKILL.md" (
  echo Error: SKILL.md not found. Run this script from the skill repository.
  pause
  exit /b 1
)

if not exist "%TARGET%" mkdir "%TARGET%"
if exist "%TARGET%\agents" rmdir /S /Q "%TARGET%\agents"
if exist "%TARGET%\references" rmdir /S /Q "%TARGET%\references"
if not exist "%TARGET%\agents" mkdir "%TARGET%\agents"
if not exist "%TARGET%\references" mkdir "%TARGET%\references"

copy /Y "%REPO_ROOT%\SKILL.md" "%TARGET%\" >nul
xcopy "%REPO_ROOT%\agents" "%TARGET%\agents\" /E /I /Y >nul
xcopy "%REPO_ROOT%\references" "%TARGET%\references\" /E /I /Y >nul

echo.
echo Installed %SKILL_NAME% to %TARGET%
echo Restart Codex to load the updated skill.
echo.
pause
