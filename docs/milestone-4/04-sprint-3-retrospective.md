# Milestone 4: Pull request reviews and Sprint 3 retrospective

Domain B: University Room and Facility Reservation System. Sprint 3. Appendix C.8 and C.12.

## Where each brief requirement is answered

| Brief requirement (repository structure, Milestone 4) | Where it is answered |
|---|---|
| PR review records on CR-01 and the boundary specifications (C.8) | [Pull request review records](#pull-request-review-records) |
| Sprint 3 retrospective (C.12) | [Retrospective](#retrospective-aland-and-shko-sprint-3) |
| Board flow and Sprint 3 tracking | [Workboard and Sprint 3 tracking](#workboard-and-sprint-3-tracking) |
| Milestone 3 feedback resolved (rubric criterion 5) | [Milestone 3 feedback](#milestone-3-feedback) |

## Workboard and Sprint 3 tracking

| Card | Deliverable | Pull request | Status |
|---|---|---|---|
| [#31](https://github.com/aland-gailan/facility-reservation/issues/31) | 4.1 to 4.3 and ADR-002 | [#33](https://github.com/aland-gailan/facility-reservation/pull/33) | Done: merged 2026-12-11 23:14 UTC |
| [#32](https://github.com/aland-gailan/facility-reservation/issues/32) | SD-01 for the requirement owner | none (a decision, not a change) | Backlog, by design |
| [#34](https://github.com/aland-gailan/facility-reservation/issues/34) | Fill team records from measurements | [#35](https://github.com/aland-gailan/facility-reservation/pull/35) | Done |
| [#36](https://github.com/aland-gailan/facility-reservation/issues/36), [#37](https://github.com/aland-gailan/facility-reservation/issues/37) | Findings from the reviews after merge | see below | #37 resolved in Milestone 4 (BT-13); #36 in Backlog |

Sprint 3 forecast about 1.2 h elapsed (Sprint 2 review); actual 1.20 h for card #31 (4.2 flow metrics).

## Milestone 3 feedback

No feedback on Milestone 3 had been received from the module leader by 2026-12-12 (confirmed by Aland). Peer feedback and its resolution:

| Feedback (source) | Resolution | Where |
|---|---|---|
| Dependency directions and the 20-cell state table checked, no fault ([#29 review after merge](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308321086)) | Nothing to change | Milestone 3, 3.2 and 3.3 |
| No-show not covered: a CONFIRMED reservation whose period passes without check-in keeps counting towards the quota (same review) | **Logged, not changed**: what counts as "active" is a business rule for the requirement owner (facilities office), like SD-01; changing it now would also change the Milestone 2 quota tests T-08 to T-13. Issue [#36](https://github.com/aland-gailan/facility-reservation/issues/36) | Issue #36 |
| Clearance expiring on the booking date was not tested ([#33 review after merge](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308328403)) | **Fixed**: decided that `expires_on` is inclusive (valid through that date) and added BT-13 | 4.3, BT-13; issue [#37](https://github.com/aland-gailan/facility-reservation/issues/37) |

## Pull request review records

Copied from GitHub. The approval that allowed the merge has no text, and an earlier written review contained unfilled template placeholders, so neither is counted. Shko then posted a **review after merge** (drafted with AI assistance and checked by Shko against the merged files before posting, as stated in the review): it is the record below.

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete finding | What changed |
|---|---|---|---|---|---|
| [#33](https://github.com/aland-gailan/facility-reservation/pull/33) | CR-01: gate before policy, flag before register, footprint groups | [Review after merge, 23:29 UTC](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308328403) | Order category, flag, gate, policy, conflict; flag before gate so J-1 never opens the file; gate separate from `BookingPolicy`, failures become `REGISTER_UNAVAILABLE`; footprint 5 changed, 9 new | None for CR-01 order | Nothing needed |
| [#33](https://github.com/aland-gailan/facility-reservation/pull/33) | Boundary specs BT-01 to BT-12 and journeys J-1 to J-4: real adapters, fail closed | [Review after merge, 23:29 UTC](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308328403) | BT-01 to BT-08 on the real file adapter, BT-09 to BT-12 on the real HTTP client; malformed file always unavailable; J-4 fails closed for guests only; stage names match the brief | **Expiry on the booking date not tested**: BT-02 only has `expires_on` the day before; is the expiry date inclusive? | BT-13 added: `expires_on` is inclusive (issue [#37](https://github.com/aland-gailan/facility-reservation/issues/37)) |

## Retrospective: Aland and Shko, Sprint 3

Appendix C.12.

### Period and evidence brought

2026-12-12, the same compressed session as Sprints 1 and 2. Evidence: the board, `scripts/flow-metrics.py` output in `02-flow-metrics-and-change-impact.md`, the Milestone 2 to 4 pull requests, the CI runs.

### What the evidence shows

| Observation | Evidence | Action | Owner and date |
|---|---|---|---|
| Lead time is almost all waiting for review | Flow metrics: cycle time within minutes of lead time for every card | Review each PR as soon as it opens | Shko, next work |
| WIP of 5 at measurement, against a limit of 2 | Flow metrics: WIP 5 at 22:02 UTC, 0 at 23:17 UTC | Return to the WIP limit of 2 | Aland, after Milestone 4 |
| CR-01 was absorbed mostly by new classes | Footprint: about 17 changed lines in 5 classes | Keep class and port names stable so later changes stay small | Aland, ongoing |
| A suspected defect was found and logged, not fixed | SD-01 (characterisation case CH-09, issue [#32](https://github.com/aland-gailan/facility-reservation/issues/32)) | Get the requirement owner's decision before the guest flag is turned ON | Aland, before CR-01 goes live |
| Three of the four written reviews before merge were unfilled templates; real reviews of #29 and #33 came only after merge | #27 (22:28), #29, #33 review texts; reviews after merge at 23:28 and 23:29 UTC | Write the review before approving, not after merging | Shko, next work |

### Process note

The compressed timeline was a real limitation: Sprints 1 to 3 were drafted in one session, so reviews come after all designs exist, and the flow metrics for those sprints only exist once the pull requests are merged. What it cost: no iteration between design and review inside a sprint, and WIP far above the agreed limit.

### Actions agreed

1. Count a review as evidence only if it names what was checked; no template text. Owner: Shko, next work.
2. Decide SD-01 with the requirement owner before `guest.booking.enabled` is turned ON. Owner: Aland.
3. Return to the WIP limit of 2. Owner: Aland, after Milestone 4.

Recorded by the assistant from GitHub data at Aland's request, 2026-12-12; not discussed in a meeting.

### Last retrospective's actions

Sprint 2 actions (`../milestone-3/04-sprint-2-retrospective.md`): (1) approve stacked PRs one at a time: done, #29 then #33 were approved and merged in order; (2) write what was checked in every approval: **done late**, the #33 approval has no text and the written review came after merge; (3) CSV in the review focus: not applicable, #33 added CSV rows but its review focus did not name them.

## What this evidence does not show

- The review records and actions were filled in from GitHub data. Person-hours were not recorded.
