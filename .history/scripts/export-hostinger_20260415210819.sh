#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
OUT_DIR="$ROOT_DIR/exports"
STAMP="$(date +"%Y%m%d-%H%M%S")"
ZIP_NAME="hostinger-export-$STAMP.zip"
ZIP_PATH="$OUT_DIR/$ZIP_NAME"

cd "$ROOT_DIR"

echo "[1/3] Build Vite app..."
npm run build

if [[ ! -d "$DIST_DIR" ]]; then
  echo "Build failed: dist folder not found." >&2
  exit 1
fi

mkdir -p "$OUT_DIR"

if [[ -f "$DIST_DIR/.htaccess" ]]; then
  rm -f "$DIST_DIR/.htaccess"
fi

echo "[2/3] Create Hostinger ZIP export..."
(
  cd "$DIST_DIR"
  zip -r "$ZIP_PATH" . > /dev/null
)

echo "[3/3] Done"
echo "Export ready: $ZIP_PATH"
echo "Upload this ZIP to your Hostinger public_html folder and extract it there."
