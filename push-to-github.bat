@echo off
setlocal
cd /d "%~dp0"

REM Use Git from default install path if not in PATH
if not defined PATH_GIT (
    if exist "C:\Program Files\Git\cmd\git.exe" set "PATH=C:\Program Files\Git\cmd;%PATH%"
    if exist "C:\Program Files (x86)\Git\cmd\git.exe" set "PATH=C:\Program Files (x86)\Git\cmd;%PATH%"
)

where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git not found.
    echo Install Git from https://git-scm.com and run this again.
    echo Or add Git to system PATH.
    pause
    exit /b 1
)

if not exist ".git" (
    echo Initializing git...
    git init
)

git remote remove origin 2>nul
git remote add origin https://github.com/chchallenge90-sys/06_94PAGE.git

echo Adding files...
git add .
git status
echo.

set /p CONFIRM="Commit and push? Type Y then Enter: "
if /i not "%CONFIRM%"=="Y" (
    echo Cancelled.
    pause
    exit /b 0
)

git commit -m "Initial commit MAISON fashion landing"
if errorlevel 1 git commit -m "Update MAISON project"

git branch -M main 2>nul
echo Pushing to origin main...
git push -u origin main

if errorlevel 1 (
    echo.
    echo Push failed. You may need to sign in to GitHub.
    echo Run: git push -u origin main
    pause
    exit /b 1
)

echo.
echo Done. Check https://github.com/chchallenge90-sys/06_94PAGE
pause
