#!/usr/bin/env bash
# Thin shim → Node installer (canonical runtime).
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NODE=""
if [[ -n ${LITERAL_HOOK_NODE:-} ]]; then
  NODE="$LITERAL_HOOK_NODE"
elif command -v node >/dev/null 2>&1; then
  NODE="$(command -v node)"
fi
if [[ -z $NODE ]]; then
  echo "literal install: Node.js 18+ is required for the installer and host hooks." >&2
  echo "Install Node from https://nodejs.org then re-run. (Skills-only manual copy is still possible.)" >&2
  exit 1
fi
exec "$NODE" "$ROOT/installer/install.js" "$@"
