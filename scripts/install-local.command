#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

bash "$SCRIPT_DIR/install-local.sh"

echo
echo "You can close this window after restarting Codex."
read -r -p "Press Enter to close..." _
