#!/bin/bash
# Jalankan di server setelah clone/pull dari GitHub
# Usage: bash scripts/deploy-server.sh

set -e

APP_DIR="/home/hendiksaputra/portfolio"
APP_NAME="portfolio"
PORT=3002

echo "============================================"
echo " Deploy Portfolio dari GitHub (port $PORT)"
echo "============================================"

cd "$APP_DIR"

echo "[1/5] Pull latest code..."
git pull origin main

echo "[2/5] Install dependencies..."
npm install

echo "[3/5] Build application..."
npm run build

echo "[4/5] Prepare standalone package..."
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/

echo "[5/5] Restart PM2..."
if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 restart "$APP_NAME"
else
  cd .next/standalone
  PORT=$PORT HOSTNAME=0.0.0.0 pm2 start server.js --name "$APP_NAME"
  cd "$APP_DIR"
fi

pm2 save

echo ""
echo "Deploy selesai!"
echo "Akses: http://103.172.204.34:$PORT"
pm2 status
