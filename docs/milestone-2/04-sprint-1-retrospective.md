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
| Milestone 1 feedback resolved (rubric criterion 5) | [Milestone 1 feedback](#milestone-1-feedback) |

## Workboard

Sprint 1 was one compressed working session on 2026-12-12 (constraint C3). Its cards on the board "OOD Assignment - Facility Reservation":

| Card | Deliverable | Pull request | Board status |
|---|---|---|---|
| [#24](https://github.com/aland-gailan/facility-reservation/issues/24) | 2.1 and 2.2 | [#26](https://github.com/aland-gailan/facility-reservation/pull/26) | Done (merged 2026-12-11 22:43 UTC) |
| [#25](https://github.com/aland-gailan/facility-reservation/issues/25) | 2.3 and 2.4 | [#27](https://github.com/aland-gailan/facility-reservation/pull/27) | Done (merged 2026-12-11 23:01 UTC) |

Definition of Done: the ten conditions in [`05-team-agreements-and-dod.md`](../milestone-1/05-team-agreements-and-dod.md#conditions). A card is Done only when reviewed, green and merged; both cards reached Done. (Times are UTC; in Erbil it was already 2026-12-12.)

**WIP exception.** To meet the deadline, the Milestone 2, 3 and 4 pull requests were opened in one session and were in Review together, above the limit of 2. This is a deliberate break of our own agreement, recorded here rather than hidden.

## Actual against forecast

The Milestone 1 forecast (`04-wireframes-and-plan.md`, iteration plan) was 11.0 person-hours of selected work, from 12.8 available after the reserve.

| Work | Forecast (person-hours) | Actual |
|---|---:|---|
| Card [#24](https://github.com/aland-gailan/facility-reservation/issues/24) (2.1 and 2.2) | | 0.93 h elapsed |
| Card [#25](https://github.com/aland-gailan/facility-reservation/issues/25) (2.3 and 2.4) | | 1.23 h elapsed |
| US-01 slice tasks (contract, modelling, AAA, review) | 5.0 | inside the two cards above |
| Rest of Milestone 2 (2.1 to 2.4) | 6.0 | inside the two cards above |
| **Total** | **11.0** person-hours | **1.23 h** elapsed for the whole sprint (21:47 to 23:01 UTC; the two cards overlapped) |

Actual is clock time from GitHub, measured the same way as Sprint 0 (issue created to pull request merged, [`docs/time-log.md`](../time-log.md#how-time-is-measured)), by `scripts/flow-metrics.py`. Person-hours of effort were not recorded (team decision in the time log), so actual and forecast are different units. What the comparison does show: the sprint took about a ninth of the forecast in elapsed time, because the assistant drafted the documents (the forecast assumed the team writes them) and the team only reviewed. The forecast was therefore wrong in its assumption, not in its arithmetic. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Sprint 2 forecast

Sprint 2 is Milestone 3. Proposed by the assistant and kept by Aland. Measured afterwards: card [#28](https://github.com/aland-gailan/facility-reservation/issues/28) took 1.19 h elapsed against this 4.0-hour forecast, for the same reason as Sprint 1.

| Work (Milestone 3 deliverable) | Aland | Shko | Total |
|---|---:|---:|---:|
| 3.1 Adapter, translation table, Decorator, declined pattern | 0.5 | 0.25 | 0.75 |
| 3.2 Strategy versus State, transition table, state diagrams, AAA transitions, Observer note | 0.75 | 0.5 | 1.25 |
| 3.3 Packages, matrix, principles, entities and value objects, dependency check and its deliberate failure | 0.75 | 0.5 | 1.25 |
| 3.4 ADR-001, review records, retrospective | 0.25 | 0.5 | 0.75 |
| **Total** | **2.25** | **1.75** | **4.0** |

## Milestone 1 feedback

No feedback on Milestone 1 had been received from the module leader by 2026-12-12 (confirmed by Aland). The feedback the team did receive came from the Milestone 1 pull request reviews; each point and what happened to it:

| Feedback (source) | Resolution | Where |
|---|---|---|
| Scope table columns did not separate "in this slice" from "not in this slice" ([PR #6 review](https://github.com/aland-gailan/facility-reservation/pull/6)) | Fixed: columns renamed, each deferred item names its milestone and sprint | `docs/milestone-1/01-vision-and-scope.md`, scope table |
| The time log hid that review time includes AI-assisted reviewing ([PR #10 review](https://github.com/aland-gailan/facility-reservation/pull/10)) | Fixed: "Known distortions" section added | `docs/time-log.md` |
| One 5.0-hour line for the rest of Milestone 2 was optimistic ([PR #14 review](https://github.com/aland-gailan/facility-reservation/pull/14)) | Fixed: split into one row per deliverable (now 6.0 h) | `docs/milestone-1/04-wireframes-and-plan.md` |
| Reviews of PR #8 and PR #14 were AI-assisted and should say so ([PR #16 review](https://github.com/aland-gailan/facility-reservation/pull/16)) | Fixed: marked in the evidence table, time log and AI record | `docs/milestone-1/05-team-agreements-and-dod.md` |
| The class diagram text was too small in the PDF (found in the PDF check) | Fixed: diagram laid out top to bottom ([PR #21](https://github.com/aland-gailan/facility-reservation/pull/21)) | `docs/milestone-1/02-initial-domain-model.md` |

## Pull request review records

The brief asks for at least two reviews in Sprint 1 that checked SOLID contracts or AAA completeness and found a concrete improvement. Both Sprint 1 pull requests asked for exactly that in their "Review focus". The records below are copied from GitHub. Both written reviews were posted after merge: the approvals that allowed the merges had no text, and an earlier review on #27 (22:28 UTC) contained unfilled template placeholders such as `[TestClassName]`, so it is not counted. The #26 review text was drafted by the assistant at Aland's request and checked by Shko before posting (the #27 review says so in its last line; the #26 review does not, so it is recorded here). A first copy of the #26 review was posted on #35 by mistake (23:47 UTC).

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete improvement found | What changed |
|---|---|---|---|---|---|
| [#26](https://github.com/aland-gailan/facility-reservation/pull/26) | Policy contract and LSP, composition root, failure policy | [Review after merge, 23:50 UTC](https://github.com/aland-gailan/facility-reservation/pull/26#pullrequestreview-6308562184) (the approval at 22:43 had no text) | Pre- and postconditions and invariants of `BookingPolicy.check`; `PriorityClubPolicy` breaks the contract in the three listed ways; composition root builds every collaborator and the policy map in one place; failure policy and T-18 | **No test pinned "quota before duration"**: a club holding 2 asking for 4 hours must get `QUOTA_REACHED`, not `DURATION_TOO_LONG` | T-39 added (`03-tdd-and-test-doubles.md`) |
| [#27](https://github.com/aland-gailan/facility-reservation/pull/27) | AAA completeness: off-by-one pairs, state unchanged, spy versus mock | [Written review, 22:45 UTC](https://github.com/aland-gailan/facility-reservation/pull/27#pullrequestreview-6307844427) (later dismissed by branch protection when the merge-base changed; re-approved without text at 23:01) | Off-by-one coverage at limit minus one, limit and limit plus one across T-01 to T-18; every rejection asserts state unchanged and zero sends; `RecordingNotificationSender` correctly a spy, not a mock | Say in the Sprint 1 review table which team-filled figures were still pending before submission | Done in this update: every pending figure is now filled from measurements or stated as not recorded |

## Retrospective: Aland and Shko, Sprint 1

Appendix C.12.

### Period and evidence brought

2026-12-11 (end of Sprint 0) to 2026-12-12 (Sprint 1). Evidence: the board, `docs/time-log.md`, pull requests #16 to #27 and their reviews, and the CI runs.

### What the evidence shows

| Observation | Evidence | Action | Owner and date |
|---|---|---|---|
| Shared files caused repeated conflicts, and every conflict fix dismissed an approval | PRs #14, #16, #19, #21 each needed a merge of `main`; approvals on #19 and #21 were dismissed and re-given | Update the AI record, manifest and README only in the last pull request of each milestone, or stack branches | Aland, from Sprint 2 (2026-12-12) |
| Small cards gave many review rounds for little content | Sprint 0: 10 cards for one milestone (`docs/time-log.md`) | One or two cards per milestone, each with a clear review focus | Aland, from Sprint 2 (2026-12-12) |
| Reviews found real problems | PR #6 scope columns, PR #10 time-log distortion, PR #14 estimate, PR #16 AI labels (`05-team-agreements-and-dod.md`) | Keep a written review focus on every pull request | Aland, from Sprint 2 (2026-12-12) |
| Sprint 1 broke the WIP limit on purpose | Milestone 2 to 4 pull requests open together | Return to a WIP limit of 2 if any further work is planned | Aland, for any work after Milestone 4 |

### Process note

The compressed timeline (one session per sprint) helped the team finish, but it hid effort: clock time is short because the assistant drafted the documents, and review time is the closest measure of the team's own work. Stacked pull requests were used in Sprint 1 to avoid conflict loops.

### Actions agreed

1. Shared files (README, manifest, traceability, AI record) change only in a milestone's last pull request. Owner: Aland, from Sprint 2.
2. Every pull request carries a written review focus. Owner: Aland, from Sprint 2.
3. One or two cards per milestone instead of one per file. Owner: Aland, from Sprint 2.

Recorded by the assistant from GitHub data at Aland's request, 2026-12-12; Aland asked for these to be recorded, they were not discussed in a meeting.

### Last retrospective's actions

None: this is the first retrospective.

## What this evidence does not show

- The board status, the actual hours, the review records and the agreed actions are the team's to fill in; nothing in this document claims them.
- The Sprint 2 forecast is a proposal, not an agreed plan.
- Clock times do not measure effort (see the time log).
