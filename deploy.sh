#!/bin/bash
# Hostinger deployment script

echo "Installing dependencies..."
npm install

echo "Building project..."
npm run build

echo "Deployment complete!"
echo "Files are in dist/ folder"
