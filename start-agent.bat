@echo off
cd /d "%~dp0agent"
title MediAssist AI agent (SOAP notes)
if not exist ".venv\Scripts\python.exe" (echo [X] agent\.venv is missing. & pause & exit /b 1)
.venv\Scripts\python.exe -m mediassist_agent.run --rabbitmq
echo.
echo The agent stopped. Take a screenshot of this window and send it to Claude.
pause
