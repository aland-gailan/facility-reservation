# AI assistance record: Milestone 4

Appendix C.13. One record for the whole milestone.

## Task
Draft Milestone 4 (4.1 to 4.3), write the flow-metrics script and run it against GitHub, log SD-01 as an issue, in the same compressed session as Milestones 2 and 3.

## Tool and model
Claude Code (desktop app), model Claude Opus 5.5, 2026-12-12.

## Context given
The Milestone 4 brief, the starter `LegacyOvertimePenaltyReport.java`, the Milestone 1 to 3 documents and class names, CLAUDE.md, textbook Chapters 11 to 13 and Appendix C.5, C.8, C.12.

## Output received
`docs/milestone-4/01` to `04`, `docs/ADR-002-injected-change-and-flag.md`, `scripts/flow-metrics.py`, the CR-01 rows in `docs/architecture/dependencies.csv`, the README fault tracker (with F15 and F16, found by characterisation), issue #32 (SD-01), and the Milestone 4 PDF.

## Decision
TO FILL BY TEAM after review.

## Changes made
TO FILL BY TEAM after review.

## Verification
By the assistant: the expected report lines in CH-01 to CH-12 were produced by reproducing the listing's `String.format` patterns in a script and compared with the code by reading; the flow metrics were produced by `scripts/flow-metrics.py` from GitHub timestamps and copied unchanged, with the measurement time; the CR-01 rows pass check 6; the pipeline uses the brief's stage names word for word. Independent of the assistant: TO FILL BY TEAM.

## Limits
The characterisation strings were not produced by running the Java. Flow metrics for Sprints 1 and 2 need a rerun after their pull requests are merged.
