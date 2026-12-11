# AI assistance record: Milestone 3

Appendix C.13. One record for the whole milestone.

## Task
Draft Milestone 3 (3.1 to 3.4), add the scripted dependency check and run its deliberate failure, in the same compressed session as Milestones 2 and 4.

## Tool and model
Claude Code (desktop app), model Claude Opus 5.5, 2026-12-12.

## Context given
The Milestone 3 brief, the Milestone 1 and 2 documents (class names, ports, policy contract), CLAUDE.md, textbook Chapters 8 to 10 and Appendix C.5, C.8, C.12.

## Output received
`docs/milestone-3/01` to `04`, `docs/ADR-001-layered-architecture.md`, `docs/architecture/dependencies.csv`, check 6 in `scripts/check.sh`, the practice pull request with its red and green runs, and the Milestone 3 PDF. All design choices (adapter translation, Decorator order, state table, package allocation) were proposed by the assistant.

## Decision
Accepted as drafted. Shko approved [#29](https://github.com/aland-gailan/facility-reservation/pull/29) (23:06 UTC) without written text and merged it; nothing was rejected. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Changes made
No content changes by the team before merge; the later commits only merged `main` into the branch.

## Verification
By the assistant: every class in the diagrams appears once in the package table and in the CSV; Ca, Ce and I were computed from the CSV by script; every forbidden matrix cell and an unknown package were added locally and each failed the gate; the transition table was checked for 20 cells (5 permitted, 15 rejected) against T-19 to T-38. Independent of the assistant: Shko's [review after merge](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308321086), drafted with AI assistance and checked by him against the merged files before posting. Because the assistant drafted the checklist, it is assisted review, not fully independent.

## Limits
Review comes after drafting, not during it; the provider contract of the legacy directory is assumed.
