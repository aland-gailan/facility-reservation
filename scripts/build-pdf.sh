#!/usr/bin/env bash
# Builds submissions/SE506-Milestone-<n>-Domain-B.pdf from the checked-out commit.
# Usage: bash scripts/build-pdf.sh <milestone> [--draft]
# Needs Node.js 20 and python3 with PyMuPDF (for contents page numbers).
set -euo pipefail
cd "$(dirname "$0")/.."
if [ ! -d .pdf-tools/node_modules/puppeteer ]; then
  npm install --prefix .pdf-tools --silent --no-audit --no-fund marked@12 mermaid@11 puppeteer@23
fi
node scripts/build-pdf.mjs "$@"
