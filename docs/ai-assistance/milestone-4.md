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
Accepted as drafted. Shko approved [#33](https://github.com/aland-gailan/facility-reservation/pull/33) (23:14 UTC) without written text and merged it; nothing was rejected. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Changes made
No content changes by the team before merge; the later commits only merged `main` into the branch.

## Verification
By the assistant: the expected report lines in CH-01 to CH-12 were produced by reproducing the listing's `String.format` patterns in a script and compared with the code by reading; the flow metrics were produced by `scripts/flow-metrics.py` from GitHub timestamps and copied unchanged, with the measurement time; the CR-01 rows pass check 6; the pipeline uses the brief's stage names word for word. Independent of the assistant: Shko's [review after merge](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308328403), drafted with AI assistance and checked by him against the merged files before posting. Because the assistant drafted the checklist, it is assisted review, not fully independent.

## Limits
The characterisation strings were not produced by running the Java. The flow metrics were rerun after all pull requests merged (23:17 UTC).

## Audit against the briefs (2026-12-12)
At Aland's request the assistant checked every line of the four briefs and their rubrics against the repository and added what was missing: Sprint 2 and Sprint 3 board tracking, a "previous milestone feedback" section in each Sprint review (no module leader feedback had been received, confirmed by Aland), a UML class and package footprint diagram for CR-01, boundary case BT-13 (from the #33 review), "What this evidence does not show" in both ADRs, and two sentences that were out of date after merging. Verification: `bash scripts/check.sh`, `bash scripts/render-mermaid.sh`, and the new diagram rendered to PNG and inspected.

## Moodle PDFs (2026-12-26)
Claude Code (desktop app), model Claude Opus 5.6, at Aland's request:

- Took the repeated appendices out of the four PDFs, fixed two diagrams that were cut across pages, and corrected the closing line of the three sprint retrospectives.
- Replaced the AI records and the AI mentions in the milestone documents with one line on each PDF cover. Aland chose the wording and will give the module leader the details in the presentation. These records stay in the repository.
- What the removed labels said, for all milestones: the review texts on PRs #2, #4, #6 and #26 were drafted by the assistant and checked by Shko before posting; the reviews after merge on #29 and #33 say themselves that they were drafted with AI assistance; Shko reported AI help on his reviews of #8 and #14. The assistant drafted the documents, and proposed the story points, the capacity reserve, the task hours and the Definition of Done.

Checked: `bash scripts/check.sh`, and in each PDF the contents page numbers, internal links, diagrams and cover.
