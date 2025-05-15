# scripts/bump-komo-version.sh
#!/usr/bin/env bash
set -euo pipefail

PLUGIN_DIR="plugins/komodor-frontend"

cd "$PLUGIN_DIR"

echo "🔢 Current version:"
jq .version package.json

echo "📈 Bumping version..."
yarn changeset && yarn changeset version

echo "✅ Version bumped. Remember to commit the updated package.json and yarn.lock."
