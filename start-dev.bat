@echo off
setlocal
cd /d "%~dp0"
title MediAssist - setup
echo ============================================
echo   MediAssist AI - start everything
echo ============================================

where node >nul 2>nul || (echo [X] Node.js is not installed. Install Node 24 LTS from https://nodejs.org & goto :fail)
for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set NODEMAJOR=%%v
if %NODEMAJOR% LSS 24 (echo [X] Node 24 or newer is needed. You have: & node -v & goto :fail)
where docker >nul 2>nul || (echo [X] Docker is not installed. Install Docker Desktop, start it, and run this again. & goto :fail)
docker info >nul 2>nul || (echo [X] Docker Desktop is not running. Start it, wait until it says "running", then run this again. & goto :fail)
where ffmpeg >nul 2>nul || echo [!] ffmpeg is not on the PATH - recording/transcription in the Consultation Service will not work until you install it.
netstat -ano | findstr /R /C:":3000 .*LISTENING" >nul && (echo [X] Port 3000 is already used by another app ^(e.g. another project^). Close that app first - MediAssist needs port 3000. & goto :fail)
netstat -ano | findstr /R /C:":8080 .*LISTENING" /C:":3001 .*LISTENING" /C:":3002 .*LISTENING" >nul && echo [!] Port 8080/3001/3002 is already in use - an old MediAssist backend window may still be open. Close it first.
if not exist ".env" (echo [X] .env is missing in %CD% & goto :fail)
if not exist "secrets\firebase-service-account.json" echo [!] secrets\firebase-service-account.json is missing - Firebase login will not work until you add it.

echo.
echo [1/5] Starting PostgreSQL and RabbitMQ in Docker (first time downloads images, can take a while)...
docker compose up -d --wait postgres rabbitmq || goto :fail

echo.
echo [2/5] Preparing database clients and running migrations...
for %%s in (auth-service consultation-service prescription-service notification-service audit-service) do (
  echo   - %%s
  call npm run prisma:generate -w services/%%s || goto :fail
  call npm run db:deploy -w services/%%s || goto :fail
)

echo.
echo [3/5] Setting up RabbitMQ queues...
call npm run rabbitmq:setup -w shared || goto :fail

echo.
echo [4/5] Creating the admin account (safe to run again)...
call npm run create-admin -w services/auth-service || echo [!] create-admin failed - see above. Continuing.

echo.
echo [5/5] Starting the backend and the website in two new windows...
start "MediAssist backend (gateway + services)" cmd /k npm run dev
start "MediAssist frontend (website)" cmd /k npm run dev -w frontend

echo.
echo Waiting for the website to start...
timeout /t 20 /nobreak >nul
start "" http://localhost:3000
echo.
echo Done. Website: http://localhost:3000   API gateway: http://localhost:8080
echo To stop: close the two windows, then run "docker compose stop".
pause
exit /b 0

:fail
echo.
echo ---- Something failed. Take a screenshot of this window and send it to Claude. ----
pause
exit /b 1
