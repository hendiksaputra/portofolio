#!/bin/bash
# Prepare standalone build for deployment

set -e

echo "Building application..."
npm run build

echo "Preparing standalone deployment package..."
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/

echo "Deployment package ready at .next/standalone/"
echo "Upload contents to your IDCloudHost server."
