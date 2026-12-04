#!/usr/bin/env bash
# Deploy Learn Xperience ke GitHub Pages tanpa GitHub Actions (tanpa scope `workflow`).
#
# Cara pakai:  bash scripts/deploy-pages.sh
#
# Alur: salin proyek ke drive C: (drive H: gagal untuk next build),
#       export dataset, next build, lalu force-push hasil `out/` ke branch `gh-pages`.

set -euo pipefail

REPO_OWNER="ujanggantung"
REPO_NAME="learnxperience"
SITE_URL="https://${REPO_OWNER}.github.io/${REPO_NAME}"
BASE_PATH="/${REPO_NAME}"
WORKDIR="${LX_DEPLOY_DIR:-$LOCALAPPDATA/Temp/lx-deploy}"

SRC="$(cd "$(dirname "$0")/.." && pwd)"

# RAM di host build sering mepet (PGlite + 129 static page). Naikkan heap untuk SEMUA
# langkah Node (seed, migrate, export, next build), bukan cuma build.
export NODE_OPTIONS="${NODE_OPTIONS:-} --max-old-space-size=4096"

echo "▸ Sumber : $SRC"
echo "▸ Build  : $WORKDIR"

rm -rf "$WORKDIR"
mkdir -p "$WORKDIR"

# salin proyek (tanpa artefak berat)
tar -C "$SRC" -cf - \
  --exclude=node_modules --exclude=.next --exclude=out \
  --exclude=.git --exclude=.data --exclude=.hermes . | tar -C "$WORKDIR" -xf -

cd "$WORKDIR"

echo "▸ npm ci"
npm ci --silent

echo "▸ reset + seed database lokal (PGlite di folder build)"
npm run db:reset

echo "▸ export dataset"
npm run data:export

# Opsional: cek ulang semua link sumber sebelum build (lambat, ~15 menit).
# Tanpa LX_VERIFY=1, dataset memakai linkStatus terakhir yang tersimpan di seed.
if [ "${LX_VERIFY:-0}" = "1" ]; then
  echo "▸ verify links (lambat)"
  npm run verify:links || echo "  ! ada link bermasalah — lanjut build, status tersimpan di dataset"
  npm run data:export
fi

echo "▸ next build (static export)"
NEXT_PUBLIC_SITE_URL="$SITE_URL" \
NEXT_PUBLIC_BASE_PATH="$BASE_PATH" \
npx next build --webpack

test -f out/index.html || { echo "✗ build tidak menghasilkan out/index.html"; exit 1; }

echo "▸ push gh-pages"
cd out
touch .nojekyll
git init -q -b gh-pages
git add -A
git -c user.name="$REPO_OWNER" -c user.email="${REPO_OWNER}@users.noreply.github.com" \
  commit -q -m "deploy: static build $(date -u +%Y-%m-%dT%H:%MZ)"
GIT_TERMINAL_PROMPT=0 git push -f "https://github.com/${REPO_OWNER}/${REPO_NAME}.git" gh-pages

echo "✓ Deploy selesai → $SITE_URL/"
echo "  (GitHub Pages butuh ~30-60 detik untuk refresh)"
