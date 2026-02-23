@echo off
chcp 65001 >nul
echo ========================================
echo  MAISON 프로젝트 - 의존성 설치 및 실행
echo ========================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [오류] Node.js가 설치되어 있지 않거나 PATH에 없습니다.
    echo https://nodejs.org 에서 LTS 버전을 설치한 뒤 다시 시도하세요.
    pause
    exit /b 1
)

echo [1/2] npm install 실행 중...
call npm install
if %ERRORLEVEL% neq 0 (
    echo [오류] npm install 실패
    pause
    exit /b 1
)

echo.
echo [2/2] 개발 서버 실행 중... (종료: Ctrl+C)
echo 브라우저에서 http://localhost:3000 을 열어보세요.
echo.
call npm run dev

pause
