#!/usr/bin/env bash
# =============================================================================
# Epic 6 — Story 6.2
# Deletes the legacy Next.js API route now that Django handles submissions.
# Run from the monorepo root: bash epic6_cleanup.sh
#
# Monorepo structure:
#   binbyte/
#   ├── comms/        ← Django backend
#   └── binbyte-web/  ← Next.js frontend
# =============================================================================

set -e

BOLD="\033[1m"
GREEN="\033[0;32m"
CYAN="\033[0;36m"
YELLOW="\033[1;33m"
RED="\033[0;31m"
RESET="\033[0m"

success(){ echo -e "${GREEN}[✓]${RESET} $1"; }
warn()   { echo -e "${YELLOW}[!]${RESET} $1"; }

ROUTE="binbyte-web/app/api/contact/route.ts"

# ── Story 6.2: Delete legacy route ───────────────────────────────────────────
echo -e "\n${BOLD}━━━ Story 6.2 — Remove Legacy API Route ━━━${RESET}"

if [ -f "$ROUTE" ]; then
  rm "$ROUTE"
  success "Deleted: $ROUTE"

  DIR=$(dirname "$ROUTE")
  if [ -d "$DIR" ] && [ -z "$(ls -A "$DIR")" ]; then
    rm -rf "$DIR"
    success "Removed empty dir: $DIR"
  fi
else
  warn "$ROUTE not found — already deleted or path is different."
fi

# ── Verify no remaining references ───────────────────────────────────────────
echo -e "\n${BOLD}━━━ Verifying No Remaining References ━━━${RESET}"

REFS=$(grep -r "/api/contact" binbyte-web \
  --include="*.ts" \
  --include="*.tsx" \
  --include="*.js" \
  -l 2>/dev/null || true)

if [ -n "$REFS" ]; then
  echo -e "${RED}[!] Remaining references to /api/contact found in:${RESET}"
  echo "$REFS"
  echo -e "${YELLOW}Review these files — submissions now go through actions.ts → Django.${RESET}"
else
  success "No remaining references to /api/contact found."
fi

# ── Remind about env var ──────────────────────────────────────────────────────
echo ""
echo -e "${BOLD}━━━ Reminder ━━━${RESET}"
echo -e "Add to ${CYAN}binbyte-web/.env.local${RESET}:"
echo -e "  ${YELLOW}NEXT_PUBLIC_API_URL=http://localhost:8000${RESET}         # dev"
echo -e "  ${YELLOW}NEXT_PUBLIC_API_URL=https://api.binbyte.co.ke${RESET}    # production"
echo ""
success "Epic 6 cleanup done."