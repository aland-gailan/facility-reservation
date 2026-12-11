# Milestone 3, Deliverable 3.4: Pull request reviews and Sprint 2 retrospective

Domain B: University Room and Facility Reservation System. Sprint 2. Textbook alignment: Chapter 10.8 and 10.9, Appendix C.8 and C.12. ADR-001 is in [`docs/ADR-001-layered-architecture.md`](../ADR-001-layered-architecture.md).

## Where each brief requirement is answered

| Brief requirement (Deliverable 3.4) | Where it is answered |
|---|---|
| ADR-001 (C.5) | [`ADR-001-layered-architecture.md`](../ADR-001-layered-architecture.md) |
| PR reviews that inspect dependency directions and state transition completeness (C.8) | [Pull request review records](#pull-request-review-records) |
| Sprint 2 retrospective (C.12) | [Retrospective](#retrospective-aland-and-shko-sprint-2) |
| Scripted dependency check shown failing once | [Deliberate dependency violation](#deliberate-dependency-violation) |

## Pull request review records

Filled from the real reviews on GitHub; nothing is written in advance.

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete finding | What changed |
|---|---|---|---|---|---|
| Milestone 3 pull request | Dependency directions: every arrow in 3.3 against the matrix and the CSV | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |
| Milestone 3 pull request | State transition completeness: 5 states by 4 operations, 20 cells, T-19 to T-38 | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |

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
| The dependency rule is now checked by CI, not only by review | Check 6 in `scripts/check.sh`; the red and green runs above | Keep the CSV in the review focus of every design PR | TO FILL BY TEAM |
| Stacked pull requests avoided the conflict loops of Sprint 0 | Milestone 2 and 3 PRs based on each other; no merge of `main` needed while open | Keep stacking when several cards are open | TO FILL BY TEAM |
| WIP stayed above the limit of 2 for the whole session | Milestone 2 to 4 PRs open together | TO FILL BY TEAM | TO FILL BY TEAM |

### Process note

The deadline compressed Sprints 1 to 3 into one session. That kept the work moving but means reviews come after the design, not during it; review findings may arrive after later milestones already build on a document.

### Actions agreed

TO FILL BY TEAM: at most three, each with an owner and a date.

### Last retrospective's actions

The Sprint 1 actions are TO FILL BY TEAM in `../milestone-2/04-sprint-1-retrospective.md`; their outcome is TO FILL BY TEAM here.

## What this evidence does not show

- The review records and agreed actions are the team's to fill in.
- The practice run shows that one kind of violation reaches the hosted result; the other forbidden cells (application to infrastructure or ui, domain to application or ui, infrastructure to application or ui, ui to infrastructure from a class other than the composition root) and an unknown package were each added locally on 2026-12-12 and each made `scripts/check.sh` fail with its own line; the composition-root exception passed.
