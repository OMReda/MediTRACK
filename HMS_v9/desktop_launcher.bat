@echo off
TITLE MediTRACK V3
ECHO Starting MediTRACK V3...
:: Change directory to the absolute project path
cd /d "c:\Users\r3d4\.gemini\antigravity\scratch\hms-app"

:: Kill old processes
taskkill /F /IM python.exe >nul 2>&1

:: Open Browser
timeout /t 2 /nobreak >nul
start "" "http://localhost:9090/login.html"

:: Start Server
python -m http.server 9090 --bind 127.0.0.1
pause
