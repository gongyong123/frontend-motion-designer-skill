#!/usr/bin/env bash
set -euo pipefail

SKILL_NAME="frontend-experience-designer"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET="${CODEX_HOME:-$HOME/.codex}/skills/$SKILL_NAME"

if [[ ! -f "$REPO_ROOT/SKILL.md" ]]; then
  echo "Error: SKILL.md not found. Run this script from the skill repository." >&2
  exit 1
fi

mkdir -p "$TARGET"

if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete \
    --exclude ".git" \
    --exclude "tests" \
    --exclude "README.md" \
    "$REPO_ROOT/" "$TARGET/"
else
  mkdir -p "$TARGET"
  rm -rf "$TARGET/agents" "$TARGET/references" "$TARGET/scripts"
  cp -R "$REPO_ROOT/SKILL.md" "$TARGET/"
  cp -R "$REPO_ROOT/agents" "$TARGET/"
  cp -R "$REPO_ROOT/references" "$TARGET/"
  cp -R "$REPO_ROOT/scripts" "$TARGET/"
fi

echo "Installed $SKILL_NAME to $TARGET"
echo "Restart Codex to load the updated skill."
