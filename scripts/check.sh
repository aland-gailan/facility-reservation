#!/usr/bin/env bash
# Repository gate for a design-only submission.
# Run from anywhere: bash scripts/check.sh
# Exit code 0 means every check passed; 1 means at least one failed.
# Needs only bash, grep, sed, awk and find (macOS or Linux).

set -u
cd "$(dirname "$0")/.." || exit 1

failures=0
fail() { echo "FAIL  $*"; failures=$((failures + 1)); }
pass() { echo "ok    $*"; }
section() { echo; echo "== $* =="; }

trim() { printf '%s' "$1" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//'; }

# Text files we own (never .git, generated output or dependencies).
text_files() {
  find . \( -path ./.git -o -path ./node_modules -o -path ./.mermaid-out -o -path ./.pdf-tools \) -prune -o \
    -type f \( -name '*.md' -o -name '*.java' -o -name '*.sh' -o -name '*.yml' \
    -o -name '*.yaml' -o -name '*.csv' -o -name '*.txt' \) -print | sort
}

# ---------------------------------------------------------------------------
section "1. Required files and headings (scripts/required-headings.txt)"
# Each line is "path" (file must exist) or "path | heading" (file must contain
# that exact line). Lines starting with # are comments. Every pull request that
# adds a deliverable adds its own lines here.
manifest=scripts/required-headings.txt
if [ ! -f "$manifest" ]; then
  fail "$manifest is missing"
else
  while IFS= read -r line || [ -n "$line" ]; do
    case "$line" in ''|'#'*) continue ;; esac
    path=$(trim "${line%%|*}")
    heading=""
    case "$line" in *'|'*) heading=$(trim "${line#*|}") ;; esac
    if [ ! -f "$path" ]; then
      fail "missing file: $path"
    elif [ -z "$heading" ]; then
      pass "file exists: $path"
    elif grep -Fxq -- "$heading" "$path"; then
      pass "$path has heading: $heading"
    else
      fail "$path lacks heading: $heading"
    fi
  done < "$manifest"
fi

# ---------------------------------------------------------------------------
section "2. Starter listings carry the reconstruction label"
label="Reconstructed by the team from the Milestone briefs"
found_starter=0
for f in docs/starter/*.java; do
  [ -f "$f" ] || continue
  found_starter=1
  if head -n 5 "$f" | grep -Fq "$label"; then
    pass "$f is labelled"
  else
    fail "$f must start with the reconstruction label"
  fi
done
[ "$found_starter" -eq 1 ] || fail "no starter listings found in docs/starter/"

# ---------------------------------------------------------------------------
section "3. Design only: no Java source outside docs/starter/"
stray=$(find . \( -path ./.git -o -path ./docs/starter -o -path ./.pdf-tools -o -path ./node_modules \) -prune -o -type f -name '*.java' -print)
if [ -z "$stray" ]; then
  pass "only the starter listings are .java files"
else
  for f in $stray; do fail "Java file outside docs/starter/: $f"; done
fi

# ---------------------------------------------------------------------------
section "4. Writing style: no em dashes"
emdash=$(printf '\342\200\224')
hits=$(text_files | while IFS= read -r f; do grep -nF -- "$emdash" "$f" /dev/null; done)
if [ -z "$hits" ]; then
  pass "no em dashes in text files"
else
  printf '%s\n' "$hits" | while IFS= read -r h; do echo "FAIL  em dash at $h"; done
  failures=$((failures + $(printf '%s\n' "$hits" | wc -l)))
fi

# ---------------------------------------------------------------------------
section "5. Relative links in Markdown point to files that exist"
broken=0
while IFS= read -r md; do
  dir=$(dirname "$md")
  # Pull out every ](target) and keep the target.
  for target in $(grep -o '](\([^)[:space:]]*\))' "$md" | sed -e 's/^](//' -e 's/)$//'); do
    case "$target" in
      http://*|https://*|mailto:*|'#'*) continue ;;
    esac
    file=${target%%#*}
    [ -n "$file" ] || continue
    if [ ! -e "$dir/$file" ]; then
      fail "$md links to missing $target"
      broken=$((broken + 1))
    fi
  done
done <<EOF
$(text_files | grep '\.md$')
EOF
[ "$broken" -eq 0 ] && pass "every relative link resolves"

# ---------------------------------------------------------------------------
# 6. Architecture dependency check (Milestone 3). Every row of
# docs/architecture/dependencies.csv must be allowed by the permitted-dependency
# matrix in docs/milestone-3/03-layered-package-architecture.md:
#   ui -> application, domain; ui -> infrastructure only from FacilityReservationApp
#   application -> domain;  infrastructure -> domain;  domain -> domain only.
# Same-package rows are always allowed.
deps=docs/architecture/dependencies.csv
if [ -f "$deps" ]; then
  bad=0
  while IFS=, read -r from_class from_pkg to_class to_pkg; do
    [ "$from_class" = "from_class" ] && continue
    [ -n "$from_class" ] || continue
    case "$from_pkg" in ui|application|domain|infrastructure) ;; *) fail "$deps: unknown package '$from_pkg' for $from_class"; bad=$((bad + 1)); continue ;; esac
    case "$to_pkg" in ui|application|domain|infrastructure) ;; *) fail "$deps: unknown package '$to_pkg' for $to_class"; bad=$((bad + 1)); continue ;; esac
    [ "$from_pkg" = "$to_pkg" ] && continue
    allowed=no
    case "$from_pkg>$to_pkg" in
      "ui>application"|"ui>domain"|"application>domain"|"infrastructure>domain") allowed=yes ;;
      "ui>infrastructure") [ "$from_class" = "FacilityReservationApp" ] && allowed=yes ;;
    esac
    if [ "$allowed" = no ]; then
      fail "forbidden dependency: $from_class ($from_pkg) -> $to_class ($to_pkg)"
      bad=$((bad + 1))
    fi
  done < "$deps"
  [ "$bad" -eq 0 ] && pass "every dependency in $deps is permitted by the package matrix"
fi

# ---------------------------------------------------------------------------
echo
if [ "$failures" -eq 0 ]; then
  echo "PASS: all repository checks passed."
  exit 0
fi
echo "FAILED: $failures problem(s) found."
exit 1
