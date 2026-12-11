# Milestone 2, Deliverable 2.4: Sprint 1 review, pull request evidence and retrospective

Domain B: University Room and Facility Reservation System. Sprint 1. Textbook alignment: Chapter 7.8, Appendix C.8 and C.12.

## Where each brief requirement is answered

| Brief requirement (Deliverable 2.4) | Where it is answered |
|---|---|
| Updated workboard: which Sprint 1 tasks reached Done against the Definition of Done | [Workboard](#workboard) |
| Actual hours against the Milestone 1 forecast | [Actual against forecast](#actual-against-forecast) |
| Sprint 2 forecast | [Sprint 2 forecast](#sprint-2-forecast) |
| At least two PR reviews that checked SOLID contracts or AAA completeness and found a concrete improvement (C.8) | [Pull request review records](#pull-request-review-records) |
| Sprint 1 retrospective (C.12) with one improvement for Sprint 2 | [Retrospective](#retrospective-aland-and-shko-sprint-1) |

## Workboard

Sprint 1 was one compressed working session on 2026-12-12 (constraint C3). Its cards on the board "OOD Assignment - Facility Reservation":

| Card | Deliverable | Pull request | Board status |
|---|---|---|---|
| [#24](https://github.com/aland-gailan/facility-reservation/issues/24) | 2.1 and 2.2 | [#26](https://github.com/aland-gailan/facility-reservation/pull/26) | TO FILL BY TEAM (Done once merged) |
| [#25](https://github.com/aland-gailan/facility-reservation/issues/25) | 2.3 and 2.4 | this pull request | TO FILL BY TEAM (Done once merged) |

Definition of Done: the ten conditions in [`05-team-agreements-and-dod.md`](../milestone-1/05-team-agreements-and-dod.md#conditions). A card is Done only when reviewed, green and merged; at the time of writing both cards are in Review.

**WIP exception.** To meet the deadline, the Milestone 2, 3 and 4 pull requests were opened in one session and are in Review together, above the limit of 2. This is a deliberate break of our own agreement, recorded here rather than hidden.

## Actual against forecast

The Milestone 1 forecast (`04-wireframes-and-plan.md`, iteration plan) was 11.0 person-hours of selected work, from 12.8 available after the reserve.

| Work | Forecast (person-hours) | Actual |
|---|---:|---|
| US-01 slice tasks (contract, modelling, AAA, review) | 5.0 | TO FILL BY TEAM |
| Rest of Milestone 2 (2.1 to 2.4) | 6.0 | TO FILL BY TEAM |
| **Total** | **11.0** | TO FILL BY TEAM |

Clock time per card is measured the same way as Sprint 0 (issue created to pull request merged, [`docs/time-log.md`](../time-log.md#how-time-is-measured)) and is added when the cards are merged. Person-hours of effort were not recorded, so the "Actual" column needs the team's own figures.

## Sprint 2 forecast

Sprint 2 is Milestone 3. Proposed by the assistant; TO FILL BY TEAM to confirm.

| Work (Milestone 3 deliverable) | Aland | Shko | Total |
|---|---:|---:|---:|
| 3.1 Adapter, translation table, Decorator, declined pattern | 0.5 | 0.25 | 0.75 |
| 3.2 Strategy versus State, transition table, state diagrams, AAA transitions, Observer note | 0.75 | 0.5 | 1.25 |
| 3.3 Packages, matrix, principles, entities and value objects, dependency check and its deliberate failure | 0.75 | 0.5 | 1.25 |
| 3.4 ADR-001, review records, retrospective | 0.25 | 0.5 | 0.75 |
| **Total** | **2.25** | **1.75** | **4.0** |

## Pull request review records

The brief asks for at least two reviews in Sprint 1 that checked SOLID contracts or AAA completeness and found a concrete improvement. Both Sprint 1 pull requests ask for exactly that in their "Review focus". The records are filled from the real reviews; none is written in advance.

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete improvement found | What changed |
|---|---|---|---|---|---|
| [#26](https://github.com/aland-gailan/facility-reservation/pull/26) | Policy contract and LSP, composition root, failure policy | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |
| This PR | AAA completeness: off-by-one pairs, state unchanged, spy versus mock | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |

## Retrospective: Aland and Shko, Sprint 1

Appendix C.12.

### Period and evidence brought

2026-12-11 (end of Sprint 0) to 2026-12-12 (Sprint 1). Evidence: the board, `docs/time-log.md`, pull requests #16 to #27 and their reviews, and the CI runs.

### What the evidence shows

| Observation | Evidence | Action | Owner and date |
|---|---|---|---|
| Shared files caused repeated conflicts, and every conflict fix dismissed an approval | PRs #14, #16, #19, #21 each needed a merge of `main`; approvals on #19 and #21 were dismissed and re-given | Update the AI record, manifest and README only in the last pull request of each milestone, or stack branches | TO FILL BY TEAM |
| Small cards gave many review rounds for little content | Sprint 0: 10 cards for one milestone (`docs/time-log.md`) | One or two cards per milestone, each with a clear review focus | TO FILL BY TEAM |
| Reviews found real problems | PR #6 scope columns, PR #10 time-log distortion, PR #14 estimate, PR #16 AI labels (`05-team-agreements-and-dod.md`) | Keep a written review focus on every pull request | TO FILL BY TEAM |
| Sprint 1 broke the WIP limit on purpose | Milestone 2 to 4 pull requests open together | Return to a WIP limit of 2 if any further work is planned | TO FILL BY TEAM |

### Process note

The compressed timeline (one session per sprint) helped the team finish, but it hid effort: clock time is short because the assistant drafted the documents, and review time is the closest measure of the team's own work. Stacked pull requests were used in Sprint 1 to avoid conflict loops.

### Actions agreed

TO FILL BY TEAM: at most three, each with an owner and a date. Proposed: (1) shared files in the last pull request only; (2) one written review focus per pull request.

### Last retrospective's actions

None: this is the first retrospective.

## What this evidence does not show

- The board status, the actual hours, the review records and the agreed actions are the team's to fill in; nothing in this document claims them.
- The Sprint 2 forecast is a proposal, not an agreed plan.
- Clock times do not measure effort (see the time log).
