#!/usr/bin/env python3
"""Flow metrics from GitHub timestamps (Milestone 4, Deliverable 4.2).

Usage: python3 scripts/flow-metrics.py   (needs the gh CLI, signed in)

Measurement contract (docs/milestone-4/02-flow-metrics-and-change-impact.md):
  card        = a GitHub issue named by a pull request's "Board card:" line
  lead time   = issue created  -> the card's last delivering pull request merged
  cycle time  = first commit of the card's first pull request -> that merge
  done        = the delivering pull request is merged
  WIP         = cards whose pull request is open (Building or Review) now
  age         = now - issue created, for cards not done
Practice pull requests ("[Practice" in the title) never merge and are left out.
All times are UTC; durations are in hours.
"""
import json
import re
import subprocess
from datetime import datetime, timezone

REPO = "aland-gailan/facility-reservation"


def gh(*args):
    return json.loads(subprocess.check_output(["gh", *args, "--repo", REPO]))


def t(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00"))


def h(delta):
    return delta.total_seconds() / 3600


now = datetime.now(timezone.utc)
prs = gh("pr", "list", "--state", "all", "--limit", "200",
         "--json", "number,title,body,state,createdAt,mergedAt")
cards = {}
for pr in prs:
    if "[Practice" in pr["title"]:
        continue
    m = re.search(r"Board card: (?:closes )?#(\d+)", pr["body"] or "")
    if not m:
        continue
    commits = gh("pr", "view", str(pr["number"]), "--json", "commits")["commits"]
    first = min(t(c["committedDate"]) for c in commits) if commits else t(pr["createdAt"])
    cards.setdefault(int(m.group(1)), []).append((pr, first))

rows = []
for n, items in sorted(cards.items()):
    issue = gh("issue", "view", str(n), "--json", "createdAt,title")
    created = t(issue["createdAt"])
    merged = [t(p["mergedAt"]) for p, _ in items if p["mergedAt"]]
    open_ = [p for p, _ in items if p["state"] == "OPEN"]
    start = min(f for _, f in items)
    done = max(merged) if merged and not open_ else None
    rows.append((n, issue["title"][:60], created, start, done,
                 ",".join("#%d" % p["number"] for p, _ in items)))

print("| Card | Title | Pull requests | Lead time (h) | Cycle time (h) | Age if not done (h) |")
print("|---|---|---|---:|---:|---:|")
for n, title, created, start, done, prl in rows:
    lead = "%.2f" % h(done - created) if done else ""
    cyc = "%.2f" % h(done - start) if done else ""
    age = "" if done else "%.2f" % h(now - created)
    print(f"| #{n} | {title} | {prl} | {lead} | {cyc} | {age} |")

done_rows = [r for r in rows if r[4]]
if done_rows:
    leads = sorted(h(r[4] - r[2]) for r in done_rows)
    cycles = sorted(h(r[4] - r[3]) for r in done_rows)
    span = h(max(r[4] for r in done_rows) - min(r[2] for r in done_rows))
    med = lambda v: (v[len(v) // 2] if len(v) % 2 else (v[len(v) // 2 - 1] + v[len(v) // 2]) / 2)
    print()
    print(f"Measured at {now:%Y-%m-%d %H:%M} UTC.")
    print(f"Done: {len(done_rows)} cards. Median lead time {med(leads):.2f} h, median cycle time {med(cycles):.2f} h.")
    print(f"Throughput: {len(done_rows)} cards in {span:.2f} h of elapsed time ({len(done_rows) / span:.2f} cards per hour).")
print(f"WIP now (cards with an open pull request): {len(rows) - len(done_rows)}.")
