@echo off
cd /d "%~dp0"
title MediAssist frontend (website)
call npm run dev -w frontend
echo.
echo The website stopped. Take a screenshot of this window and send it to Claude.
pause
