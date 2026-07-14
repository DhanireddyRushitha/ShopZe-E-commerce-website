@echo off
title ShopZe Startup Helper
echo ===================================================
echo               ShopZe E-Commerce Startup
echo ===================================================
echo.
echo [1/3] Navigating to project directory...
cd /d "C:\Users\DELL LAT 5430\.gemini\antigravity\scratch\shopze"

echo [2/3] Starting Vite local development server...
echo (This will open a new process window running 'npm run dev')
start cmd /k "npm run dev"

echo [3/3] Waiting for server to initialize...
timeout /t 3 /nobreak > nul

echo Opening ShopZe in your default web browser...
start http://localhost:5173

echo.
echo ===================================================
echo ShopZe is now running! 
echo Keep the command window open to keep the server alive.
echo Press any key to exit this startup helper.
echo ===================================================
pause > nul
