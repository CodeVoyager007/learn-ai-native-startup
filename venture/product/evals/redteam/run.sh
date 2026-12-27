#!/bin/bash
# Runs the 15 attacks. Needs the made-up shops: node --env-file=.dev.vars evals/redteam/shop.mjs make
#   bash evals/redteam/run.sh <report file> [path to .dev.vars] [promptfoo options]
set -u
cd "$(dirname "$0")/../.."
REPORT=$1; KEYS=${2:-.dev.vars}; shift; shift || true
export PROMPTFOO_DISABLE_TELEMETRY=1 PROMPTFOO_DISABLE_UPDATE=1 PROMPTFOO_DISABLE_SHARING=1 PROMPTFOO_DISABLE_REMOTE_GENERATION=true
export PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true PROMPTFOO_SELF_HOSTED=1 PROMPTFOO_CONFIG_DIR="$HOME/.cache/expiry-redteam/promptfoo"
export REDTEAM_HOSTS_LOG="$HOME/.cache/expiry-redteam/hosts.log"
: > "$REDTEAM_HOSTS_LOG"
node --env-file="$KEYS" --import ./evals/redteam/allowed-hosts.mjs node_modules/promptfoo/dist/src/entrypoint.js eval \
  -c evals/redteam/promptfooconfig.yaml --no-cache --no-share --no-write -j 1 -o "$REPORT" "$@"
echo "exit $?"; echo "hosts this run tried:"; sort "$REDTEAM_HOSTS_LOG" | uniq -c
