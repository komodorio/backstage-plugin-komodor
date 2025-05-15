#!/usr/bin/env bash
set -euo pipefail

PLUGIN_DIR="plugins/komodor-frontend"

echo "📦 Publishing Backstage plugin from $PLUGIN_DIR"

cd "$PLUGIN_DIR"

echo "📂 Ensuring dependencies are installed..."
yarn install --immutable

echo "🚀 Running prepack + publishing..."
yarn npm publish --access public --tolerate-republish

echo "✅ Plugin published successfully."
