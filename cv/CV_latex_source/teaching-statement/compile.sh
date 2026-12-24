#!/usr/bin/env bash
# Compile the teaching statement (self-contained in this directory).
# Usage: ./compile.sh
# Requires: fit-sydney-bme.tex (or whatever \fitparagraph names) beside teaching-statement.tex
set -euo pipefail
cd "$(dirname "$0")"
MAIN="${1:-teaching-statement}"
TEX="${MAIN%.tex}.tex"
if [[ ! -f "$TEX" ]]; then
  echo "error: $TEX not found" >&2
  exit 1
fi
pdflatex -interaction=nonstopmode -halt-on-error "$TEX"
pdflatex -interaction=nonstopmode -halt-on-error "$TEX"
echo "Wrote $(pwd)/${MAIN%.tex}.pdf"
pdfinfo "${MAIN%.tex}.pdf" 2>/dev/null | grep -E 'Pages|File size' || true
