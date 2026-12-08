#!/bin/bash
# Builds the static site and refreshes ~/Desktop/goeun-portfolio-deploy:
#   업로드용-사이트/  the built site, ready to upload anywhere
#   소스코드/         the project without node_modules and build output, for GitHub + Vercel
set -euo pipefail
cd "$(dirname "$0")/.."
DEST="$HOME/Desktop/goeun-portfolio-deploy"

npm run build

mkdir -p "$DEST"
rm -rf "$DEST/업로드용-사이트" "$DEST/소스코드"
cp -R out "$DEST/업로드용-사이트"
rsync -a \
  --exclude node_modules --exclude .next --exclude out --exclude storybook-static \
  --exclude '*.tsbuildinfo' --exclude '.DS_Store' --exclude '*.sb-*' \
  ./ "$DEST/소스코드/"
cp scripts/배포가이드.md "$DEST/배포가이드.md"
cp scripts/미리보기.command "$DEST/미리보기.command" && chmod +x "$DEST/미리보기.command"

echo "Done: $DEST"
du -sh "$DEST/업로드용-사이트" "$DEST/소스코드"
