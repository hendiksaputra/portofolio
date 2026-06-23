@echo off
setlocal

echo ============================================
echo  Deploy Portfolio ke IDCloudHost (Port 3002)
echo ============================================
echo.

echo [1/3] Building application...
call npm run build
if errorlevel 1 (
  echo Build FAILED!
  exit /b 1
)

echo.
echo [2/3] Preparing standalone package...
if not exist ".next\standalone" (
  echo Standalone folder not found!
  exit /b 1
)
xcopy /E /I /Y public .next\standalone\public >nul
xcopy /E /I /Y .next\static .next\standalone\.next\static >nul
copy /Y ecosystem.config.cjs .next\standalone\ecosystem.config.cjs >nul

echo.
echo [3/3] Package ready!
echo.
echo Upload folder: .next\standalone\
echo Target server: ~/portfolio  ( /home/hendiksaputra/portfolio )
echo.
echo Setelah upload, jalankan di server:
echo   mkdir -p ~/portfolio
echo   cd ~/portfolio
echo   pm2 start ecosystem.config.cjs
echo   pm2 save
echo.
echo Akses: http://103.172.204.34:3002
echo.
