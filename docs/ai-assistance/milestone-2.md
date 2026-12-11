# AI assistance record: Milestone 2

Appendix C.13. One record for the whole milestone.

## Task
Draft all four Milestone 2 deliverables (2.1 to 2.4) from the brief, in one compressed session, because the team had under an hour for Milestones 2 to 4.

## Tool and model
Claude Code (desktop app), model Claude Opus 5.5, 2026-12-12.

## Context given
The Milestone 2 brief, the merged Milestone 1 documents (class names, acceptance examples, plan), the starter listings and fault catalogue, CLAUDE.md, and textbook Chapters 5 to 7 and Appendix C.

## Output received
`docs/milestone-2/01` to `04`, the Milestone 2 rows in `docs/traceability.md`, and the Milestone 2 PDF. Every design choice (policy contract, ports, failure policy, test cases, double kinds) was proposed by the assistant.

## Decision
Accepted as drafted. Shko approved [#26](https://github.com/aland-gailan/facility-reservation/pull/26) (22:43 UTC) and [#27](https://github.com/aland-gailan/facility-reservation/pull/27) (23:01 UTC) and merged both; nothing was rejected. His written review on #27 (22:45 UTC) asked that the Sprint 1 review table say which team figures were still pending; that request is met by the follow-up that filled them from measurements. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Changes made
No content changes by the team before merge; the later commits on the branches only merged `main`. After merge, the team-data placeholders were filled from GitHub measurements (hours as elapsed time, review records copied from GitHub).

## Verification
By the assistant: class and fault names checked against Milestone 1 and the starter; limits in T-08 to T-16 checked against the policy contract; `bash scripts/check.sh` and `bash scripts/render-mermaid.sh` passed. Independent of the assistant: Shko's written review on #27 checked the off-by-one pairs, state unchanged on rejection and the spy classification. Shko's review after merge on #26 (23:50 UTC, text drafted by the assistant and checked by him) found that no test pinned "quota before duration"; T-39 was added.

## Limits
The assistant cannot supply the team's hours, board moves, review findings or retrospective decisions; they were later filled from GitHub measurements, and effort per person is stated as not recorded. Speed was preferred to iteration, so the design had no team discussion before review.
