# Milestone 3, Deliverable 3.4: Pull request reviews and Sprint 2 retrospective

Domain B: University Room and Facility Reservation System. Sprint 2. Textbook alignment: Chapter 10.8 and 10.9, Appendix C.8 and C.12. ADR-001 is in [`docs/ADR-001-layered-architecture.md`](../ADR-001-layered-architecture.md).

## Where each brief requirement is answered

| Brief requirement (Deliverable 3.4) | Where it is answered |
|---|---|
| ADR-001 (C.5) | [`ADR-001-layered-architecture.md`](../ADR-001-layered-architecture.md) |
| PR reviews that inspect dependency directions and state transition completeness (C.8) | [Pull request review records](#pull-request-review-records) |
| Sprint 2 retrospective (C.12) | [Retrospective](#retrospective-aland-and-shko-sprint-2) |
| Scripted dependency check shown failing once | [Deliberate dependency violation](#deliberate-dependency-violation) |
| Board flow and Sprint 2 tracking (rubric criterion 1) | [Workboard and Sprint 2 tracking](#workboard-and-sprint-2-tracking) |
| Milestone 2 feedback resolved (rubric criterion 5) | [Milestone 2 feedback](#milestone-2-feedback) |

## Workboard and Sprint 2 tracking

Board "OOD Assignment - Facility Reservation". Times from GitHub, UTC, 2026-12-11 (2026-12-12 in Erbil).

| Card | Deliverable | Pull request | Times (UTC) | Status |
|---|---|---|---|---|
| [#28](https://github.com/aland-gailan/facility-reservation/issues/28) | 3.1 to 3.4 and ADR-001 | [#29](https://github.com/aland-gailan/facility-reservation/pull/29) | Card created 21:54; #29 opened (Review) 21:59; merged (Done) 23:06 | Done: reviewed, both CI checks green, merged |
| [#30](https://github.com/aland-gailan/facility-reservation/pull/30) (practice PR, no card) | Deliberate dependency violation | closed unmerged | Red run, then green run | Closed by design |

| Measure | Forecast (Sprint 1 review) | Actual (GitHub) |
|---|---:|---:|
| Sprint 2 work | 4.0 person-hours | 1.19 h elapsed from card created to merge (`scripts/flow-metrics.py`) |

Elapsed time is not effort; person-hours were not recorded (time-log decision). The gap has the same cause as in Sprint 1: the assistant drafted the documents and the team reviewed them. Most of the 1.19 h was waiting for the Milestone 2 pull requests below #29 in the stack: #27 merged at 23:01 and #29 five minutes later.

**Sprint 3 forecast** (Milestone 4), using Sprint 2 as the baseline rather than the Milestone 1 assumption: one card, about 1.2 h elapsed, of which most is review. Measured afterwards: card #31 took 1.20 h (Milestone 4, 4.2).

## Milestone 2 feedback

No feedback on Milestone 2 had been received from the module leader by 2026-12-12 (confirmed by Aland). Peer feedback and its resolution:

| Feedback (source) | Resolution | Where |
|---|---|---|
| Say which team-filled figures are still pending before submission ([#27 review](https://github.com/aland-gailan/facility-reservation/pull/27#pullrequestreview-6307844427)) | Fixed: every pending figure filled from GitHub measurements or stated as not recorded ([PR #35](https://github.com/aland-gailan/facility-reservation/pull/35)) | `docs/milestone-2/04-sprint-1-retrospective.md` |
| No test pinned the order "quota before duration" ([#26 review after merge](https://github.com/aland-gailan/facility-reservation/pull/26#pullrequestreview-6308562184)) | Fixed: T-39 added | `docs/milestone-2/03-tdd-and-test-doubles.md` |
| Approvals were dismissed when given out of order on stacked pull requests (observed on #26 to #33) | Fixed in process: approve and merge one at a time, bottom first | Actions agreed, below |

## Pull request review records

Copied from GitHub. The brief asks for reviews that check dependency directions and state transition completeness. The approval that allowed the merge has no text, and an earlier written review contained unfilled template placeholders, so neither is counted. Shko then posted a **review after merge** (drafted with AI assistance and checked by Shko against the merged files before posting, as stated in the review) that checks both: it is the record below.

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete finding | What changed |
|---|---|---|---|---|---|
| [#29](https://github.com/aland-gailan/facility-reservation/pull/29) | Dependency directions: every arrow in 3.3 against the matrix and the CSV | [Approval, 23:06 UTC](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308065041) and [review after merge, 23:28 UTC](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308321086) | Every arrow in the 3.3 package diagram against the matrix and `dependencies.csv`; ui to infrastructure only from `FacilityReservationApp`; repository and directory ports in `domain`; check 6 red on practice PR #30, then green | None for dependencies | Nothing needed |
| [#29](https://github.com/aland-gailan/facility-reservation/pull/29) | State transition completeness: 5 states by 4 operations, 20 cells, T-19 to T-38 | [Review after merge, 23:28 UTC](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308321086) | 20 cells counted (5 permitted, 15 rejections), each covered by T-19 to T-38; terminal states reject all; CHECKED_IN rejects cancel; no public `setStatus` | **No-show not covered**: a CONFIRMED reservation whose period passes without check-in stays CONFIRMED and keeps counting towards the quota | Logged as issue [#36](https://github.com/aland-gailan/facility-reservation/issues/36); not changed in Milestone 3 |

## Deliberate dependency violation

To show the dependency check works on hosted CI, not only locally: on a practice branch, a row `Reservation,domain,InMemoryReservationRepository,infrastructure` (the domain naming an infrastructure class) was added to `dependencies.csv`, then removed.

| Step | Commit | Hosted run | Result |
|---|---|---|---|
| Violation added | `388b0d7` | [48884612460](https://github.com/aland-gailan/facility-reservation/actions/runs/48884612460) | **Failure** in Repository gate: `FAIL  forbidden dependency: Reservation (domain) -> InMemoryReservationRepository (infrastructure)`, exit code 1. The Mermaid job passed, so the check caused the red result |
| Row removed | `8c71e3c` | [48884849872](https://github.com/aland-gailan/facility-reservation/actions/runs/48884849872) | **Success**, both jobs; the CSV was again identical to the Milestone 3 branch |

The practice pull request [#30](https://github.com/aland-gailan/facility-reservation/pull/30) was closed without merging.

## Retrospective: Aland and Shko, Sprint 2

Appendix C.12.

### Period and evidence brought

2026-12-12, one compressed session (constraint C3). Evidence: the board, the Milestone 2 and 3 pull requests and their reviews, the CI runs including the deliberate violation above.

### What the evidence shows

| Observation | Evidence | Action | Owner and date |
|---|---|---|---|
| The dependency rule is now checked by CI, not only by review | Check 6 in `scripts/check.sh`; the red and green runs above | Keep the CSV in the review focus of every design PR | Aland, Sprint 3 (2026-12-12) |
| Stacked pull requests avoided the conflict loops of Sprint 0 | Milestone 2 and 3 PRs based on each other; no merge of `main` needed while open | Keep stacking when several cards are open, and approve each PR only after the one below it is merged | Aland, Sprint 3 (2026-12-12) |
| WIP stayed above the limit of 2 for the whole session | Milestone 2 to 4 PRs open together (WIP 5 at 22:02 UTC) | Accept for the deadline; record it, return to 2 afterwards | Aland, after Milestone 4 |
| Stacked approvals were dismissed: approving all PRs at once lost every approval but the first | Four approvals at 22:17 to 22:20 UTC each dismissed within 2 s, "The merge-base changed after approval" | Approve stacked PRs one at a time, bottom first | Aland and Shko, Sprint 3 |

### Process note

The deadline compressed Sprints 1 to 3 into one session. That kept the work moving but means reviews come after the design, not during it; review findings may arrive after later milestones already build on a document.

### Actions agreed

1. Approve and merge stacked pull requests one at a time, bottom first. Owner: Aland and Shko, Sprint 3.
2. Write what was checked in every approval; an approval without text does not count as review evidence. Owner: Shko, Sprint 3.
3. Keep `dependencies.csv` in the review focus of every design pull request. Owner: Aland, Sprint 3.

Recorded by the assistant from GitHub data at Aland's request, 2026-12-12; not discussed in a meeting.

### Last retrospective's actions

Sprint 1 actions (`../milestone-2/04-sprint-1-retrospective.md`): (1) shared files only in the last pull request: done, the README and AI record changed only in #29; (2) a written review focus on every pull request: done, #29 has one; (3) one or two cards per milestone: done, Milestone 3 was one card.

## What this evidence does not show

- The review records and actions were filled in from GitHub data. Person-hours were not recorded.
- The practice run shows that one kind of violation reaches the hosted result; the other forbidden cells (application to infrastructure or ui, domain to application or ui, infrastructure to application or ui, ui to infrastructure from a class other than the composition root) and an unknown package were each added locally on 2026-12-12 and each made `scripts/check.sh` fail with its own line; the composition-root exception passed.
