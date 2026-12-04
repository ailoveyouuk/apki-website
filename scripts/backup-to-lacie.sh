#!/usr/bin/env bash
# Backup APKI to the LaCie drive after each push. Usage: scripts/backup-to-lacie.sh [/Volumes/<LaCie>]
set -euo pipefail
DEST_ROOT="${1:-/Volumes/LaCie}"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
[ -d "$DEST_ROOT" ] || { echo "LaCie not found at $DEST_ROOT"; exit 1; }
B="$DEST_ROOT/APKI"; STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$B"/{repo,assets,website,logs,history}
# 1. Repo working tree (latest), without heavy rebuildable folders
rsync -a --delete --exclude node_modules --exclude .next --exclude .git "$SRC/" "$B/repo/"
# 2. Full git history as a single restorable file, plus a dated copy
git -C "$SRC" bundle create "$B/history/apki-website-latest.bundle" --all >/dev/null
cp "$B/history/apki-website-latest.bundle" "$B/history/apki-website-$STAMP.bundle"
# 3. Brand and site assets, and the built static output if present
rsync -a "$SRC/apps/corporate/public/" "$B/assets/public/"
[ -d "$SRC/apps/corporate/out" ] && rsync -a --delete "$SRC/apps/corporate/out/" "$B/website/" || true
# 4. Log entry
{ echo "$STAMP $(git -C "$SRC" log --oneline -1)"; } >> "$B/logs/backup-log.txt"
git -C "$SRC" log --oneline -20 > "$B/logs/git-log-latest.txt"
[ -f "$SRC/build.log" ] && cp "$SRC/build.log" "$B/logs/build-$STAMP.log" || true
echo "Backed up to $B at $STAMP"
