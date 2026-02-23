@echo off
chcp 65001 >nul
setlocal

:: 이 bat 파일을 더블클릭하거나, 프로젝트 폴더에서 실행하세요.
:: 반드시 "npm run dev" 할 때 쓰는 그 폴더(프로젝트 루트)에서 실행해야 합니다.

set "SCRIPT_DIR=%~dp0"
set "TARGET_DIR=%SCRIPT_DIR%public\images"
set "TARGET_FILE=%TARGET_DIR%\new-arrival-1.png"
set "SOURCE_FILE=%USERPROFILE%\.cursor\projects\d-AI-CURSOR-06-94PAGE\assets\new-arrival-1.png"

if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"

if not exist "%SOURCE_FILE%" (
    echo [오류] 원본 이미지를 찾을 수 없습니다.
    echo 경로: %SOURCE_FILE%
    echo.
    echo 위 경로에 new-arrival-1.png 가 있는지 확인하거나,
    echo 이미지 파일을 직접 아래 폴더에 넣어주세요:
    echo %TARGET_DIR%
    pause
    exit /b 1
)

copy /Y "%SOURCE_FILE%" "%TARGET_FILE%" >nul
if %ERRORLEVEL% neq 0 (
    echo [오류] 복사 실패.
    pause
    exit /b 1
)

echo [완료] 이미지가 복사되었습니다.
echo   - %TARGET_FILE%
echo.
echo 이제 npm run dev 로 서버를 띄운 뒤
echo http://localhost:3000/images/new-arrival-1.png 를 열어보세요.
pause
