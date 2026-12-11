#!/usr/bin/env bash
# Renders every ```mermaid block in the repository's Markdown to SVG, so a
# diagram that does not parse fails the build.
# Run from anywhere: bash scripts/render-mermaid.sh
# Needs Node.js 18 or later. The first run downloads @mermaid-js/mermaid-cli.
# Output goes to .mermaid-out/ (ignored by git).

set -u
cd "$(dirname "$0")/.." || exit 1

out=.mermaid-out
rm -rf "$out"
mkdir -p "$out"

# 1. Extract each block to its own .mmd file, named after its source file.
find . \( -path ./.git -o -path ./node_modules -o -path ./.pdf-tools -o -path "./$out" \) -prune -o \
  -type f -name '*.md' -print | sort | while IFS= read -r md; do
  name=$(printf '%s' "${md#./}" | tr '/' '_')
  awk -v prefix="$out/${name%.md}" '
    /^```mermaid[[:space:]]*$/ { inblock = 1; n++; file = sprintf("%s-%02d.mmd", prefix, n); next }
    inblock && /^```[[:space:]]*$/ { inblock = 0; close(file); next }
    inblock { print > file }
  ' "$md"
done

count=$(find "$out" -name '*.mmd' | wc -l | tr -d ' ')
if [ "$count" -eq 0 ]; then
  echo "No Mermaid diagrams found. Nothing to render."
  exit 0
fi
echo "Found $count Mermaid diagram(s)."

# 2. Render each one. Chromium in CI containers needs --no-sandbox.
printf '{ "args": ["--no-sandbox"] }\n' > "$out/puppeteer.json"
if command -v mmdc >/dev/null 2>&1; then
  mmdc_cmd="mmdc"
else
  mmdc_cmd="npx -y @mermaid-js/mermaid-cli"
fi

failures=0
for mmd in "$out"/*.mmd; do
  if $mmdc_cmd -q -p "$out/puppeteer.json" -i "$mmd" -o "${mmd%.mmd}.svg" > "${mmd%.mmd}.log" 2>&1; then
    echo "ok    $mmd"
  else
    echo "FAIL  $mmd"
    sed 's/^/      /' "${mmd%.mmd}.log"
    failures=$((failures + 1))
  fi
done

echo
if [ "$failures" -eq 0 ]; then
  echo "PASS: all $count diagram(s) rendered."
  exit 0
fi
echo "FAILED: $failures of $count diagram(s) did not render."
exit 1
