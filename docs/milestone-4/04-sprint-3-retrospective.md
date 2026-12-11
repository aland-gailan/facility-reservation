# Milestone 4: Pull request reviews and Sprint 3 retrospective

Domain B: University Room and Facility Reservation System. Sprint 3. Appendix C.8 and C.12.

## Where each brief requirement is answered

| Brief requirement (repository structure, Milestone 4) | Where it is answered |
|---|---|
| PR review records on CR-01 and the boundary specifications (C.8) | [Pull request review records](#pull-request-review-records) |
| Sprint 3 retrospective (C.12) | [Retrospective](#retrospective-aland-and-shko-sprint-3) |

## Pull request review records

Copied from GitHub. **No review on the Milestone 4 pull request records a concrete check.** The approval that counted has no text; the one written review contains unfilled template placeholders (for example `[cite a specific row, test, or section checked in the diff]`).

| PR | What the reviewer was asked to check | Review (link) | What was checked | Concrete finding | What changed |
|---|---|---|---|---|---|
| [#33](https://github.com/aland-gailan/facility-reservation/pull/33) | CR-01: gate before policy, flag before register, footprint groups | [Approval, 23:14 UTC](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308150543) | Not stated (no text) | None recorded | Nothing |
| [#33](https://github.com/aland-gailan/facility-reservation/pull/33) | Boundary specs BT-01 to BT-12 and journeys J-1 to J-4: real adapters, fail closed | [Written review, 22:30 UTC](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6307669965) (dismissed) | Template text with placeholders left unfilled | None recorded | Nothing |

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
| Three of the four written reviews in Sprints 1 to 3 were unfilled templates | #27 (22:28), #29, #33 review texts | Count only reviews that name what was checked | Shko, next work |

### Process note

The compressed timeline was a real limitation: Sprints 1 to 3 were drafted in one session, so reviews come after all designs exist, and the flow metrics for those sprints only exist once the pull requests are merged. What it cost: no iteration between design and review inside a sprint, and WIP far above the agreed limit.

### Actions agreed

1. Count a review as evidence only if it names what was checked; no template text. Owner: Shko, next work.
2. Decide SD-01 with the requirement owner before `guest.booking.enabled` is turned ON. Owner: Aland.
3. Return to the WIP limit of 2. Owner: Aland, after Milestone 4.

Recorded by the assistant from GitHub data at Aland's request, 2026-12-12; not discussed in a meeting.

### Last retrospective's actions

Sprint 2 actions (`../milestone-3/04-sprint-2-retrospective.md`): (1) approve stacked PRs one at a time: done, #29 then #33 were approved and merged in order; (2) write what was checked in every approval: **not done**, the #33 approval has no text; (3) CSV in the review focus: not applicable, #33 added CSV rows but its review focus did not name them.

## What this evidence does not show

- The review records, actions and their owners are the team's to fill in.
