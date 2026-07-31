#!/usr/bin/env bash
# Production deploy script for vantryx.com — lives at /home/ubuntu/deploy-vantryx.sh
# Executed ONLY via the forced-command SSH deploy key (GitHub Actions), or manually.
set -euo pipefail

REPO=/home/ubuntu/vantryx-landing
LOG=/home/ubuntu/vantryx-data/deploy.log

{
  echo "===== deploy started $(date -u +'%Y-%m-%dT%H:%M:%SZ') ====="
  cd "$REPO"

  echo "--- git pull"
  git fetch origin main
  git reset --hard origin/main   # server never drifts from main

  echo "--- npm ci"
  npm ci --no-audit --no-fund

  echo "--- build"
  npm run build                  # must COMPLETE before restart

  echo "--- restart"
  pm2 restart vantryx-landing --update-env

  echo "--- health check"
  sleep 3
  if curl -sf -o /dev/null http://127.0.0.1:3000; then
    echo "OK: app responding"
  else
    echo "FAIL: app not responding after restart" >&2
    exit 1
  fi
  echo "===== deploy finished $(date -u +'%Y-%m-%dT%H:%M:%SZ') ====="
} 2>&1 | tee -a "$LOG"
