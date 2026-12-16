#!/usr/bin/env bash
# Pulse — publier une mise à jour : build + commit + push + deploy.
#   ./deploy.sh                       # message par défaut
#   ./deploy.sh "feat: rappels du soir"
#   ./deploy.sh "fix: x" --sans-deploy
set -e
cd "$(dirname "$0")"
MSG="${1:-maj Pulse}"
[ -f firebase.json ] || { echo "Lance le script depuis le dossier pulse."; exit 1; }

echo "[1/5] build"; bash build.sh
echo "[2/5] syntaxe"; node --check app.js
echo "[3/5] commit"
if [ -n "$(git status --porcelain)" ]; then git add -A; git commit -m "$MSG"; else echo "  (rien à committer)"; fi
echo "[4/5] push"; git push
if [ "$2" = "--sans-deploy" ]; then echo "Terminé (déploiement ignoré)."; exit 0; fi
echo "[5/5] deploy"; firebase deploy --only hosting,firestore:rules
echo "Terminé — https://pulse.acx.ma"
