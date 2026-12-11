# Milestone 1, Deliverable 1.5: Team agreement, Definition of Done and repository workflow

Domain B: University Room and Facility Reservation System. Sprint 0. Textbook alignment: Chapter 3 (section 3.7), Chapter 4 (sections 4.5 and 4.6), Appendix C.4, C.7 and C.8.

## Where each brief requirement is answered

| Brief requirement (Deliverable 1.5) | Where it is answered |
|---|---|
| Definition of Done (C.4) | [Definition of Done](#definition-of-done-aland-and-shko-facility-reservation) |
| Kanban workboard policy Backlog, Ready, Building, Review, Done with an explicit WIP limit (C.7) | [Team agreement](#team-agreement-aland-and-shko), [How work moves](#how-work-moves) |
| Root README so another person can navigate from a fresh checkout | [`README.md`](../../README.md#where-to-start) |
| `scripts/check.sh` and `.github/workflows/ci.yml` verifying required files and headings | [Checks](#checks) |
| Evidence of at least one pull request peer review (C.8) where a teammate checked a deliverable | [Pull request review evidence](#pull-request-review-evidence) |

## Definition of Done: Aland and Shko, facility reservation

Appendix C.4.

### Applies to

Every card: one deliverable document or one repository change, merged into `main` through its own pull request. Version 1, 2026-12-11, from Sprint 0. Because the delivery is design only (constraint C1), "increment" means a merged, reviewed document, not running code.

### Conditions

1. The document opens with a table mapping every brief requirement it answers to the heading that answers it.
2. Where the card specifies behaviour, its acceptance examples or test specifications include the rejection paths and say what the state is afterwards ("unchanged" where it is).
3. Every claim is backed by a file, a link or a specification. Team data that is not available is marked `TO FILL BY TEAM`, never invented.
4. The document ends with "What this evidence does not show".
5. The author ran `bash scripts/check.sh` (and `bash scripts/render-mermaid.sh` when a diagram changed) before asking for review and after each correction, and added the document's headings to `scripts/required-headings.txt`.
6. Both CI checks, "Repository gate (scripts/check.sh)" and "Render Mermaid diagrams", passed on the pull request's final commit.
7. The other team member reviewed it on GitHub and wrote what was checked. Blocking findings were fixed and re-checked, and the approval is on the final commit.
8. It is merged into `main` through the pull request, its card is in Done, and its hours are in [`docs/time-log.md`](../time-log.md).
9. The README, [`docs/traceability.md`](../traceability.md) and the AI assistance record for the milestone are updated where the card changes them.
10. Both of us can explain the content without notes.

### Not covered

Meeting this definition does not show that a design works: no code is run, and no test passes or fails. It does not show that the module leader accepts our assumptions (open questions Q1 and Q2 in `01-vision-and-scope.md`). A green CI run shows that files, headings, links and diagrams are in order, not that the content under them is correct; the review does that.

### Ready policy

A card moves to Ready when its issue names the brief section it answers and says what "done" means for it, and when every document it links to is already merged. Example: card #13 (wireframes and plan) linked to the domain model, so it could not be reviewed until PR #12 was merged. In Sprint 0 no card stopped in Ready: each was created when its work started and went straight to Building. From Sprint 1, cards are refined into Ready before the session starts.

### Agreement and review

Proposed by the assistant on 2026-12-11 from the textbook's Definition of Done (sections 3.7 and 4.5) and our Sprint 0 practice. It is agreed when the pull request for this document is opened by Aland and approved by Shko. We reread it at each sprint retrospective, and whenever a check is added to the gate. A change is made by pull request like any other card.

## Team agreement: Aland and Shko

Appendix C.7.

### Where things live

| What | Where |
|---|---|
| Requirements | The four milestone briefs (Moodle). Each document names the brief section it answers |
| Stories, acceptance examples, identifiers | `docs/milestone-1/03-backlog-and-acceptance.md`, traced in `docs/traceability.md` |
| Decisions and assumptions | Decision notes and assumptions in `docs/milestone-1/01-vision-and-scope.md`; ADRs from Milestone 3 |
| Open questions | The open-questions table in `01-vision-and-scope.md`, and GitHub issues |
| Work items | One GitHub issue per card, on the Projects board "OOD Assignment - Facility Reservation" |
| Evidence | Pull requests and their reviews, CI runs, `docs/time-log.md`, and `docs/ai-assistance/` |

### How work moves

Board columns: **Backlog, Ready, Building, Review, Done.**

| Column | A card enters when | Counts toward WIP |
|---|---|---|
| Backlog | It is created and ordered | No |
| Ready | It meets the Ready policy above | No |
| Building | Someone starts the work on its own branch. A draft pull request is still Building | **Yes** |
| Review | Its pull request is opened (not a draft) and review is requested. A card with changes requested stays in Review while the author fixes it | **Yes** |
| Done | Its pull request is merged and the Definition of Done is met | No |

**WIP limit: at most 2 cards across Building and Review combined.** This is the textbook's policy (section 4.5). A blocked card still counts. If the limit is reached, we help finish a card under review rather than start a new one.

```mermaid
flowchart LR
    B[Backlog] --> R[Ready]
    R --> BU[Building]
    BU --> RV[Review]
    RV -->|changes requested: fix, stays in Review| RV
    RV -->|approved, CI green, merged| D[Done]
    subgraph WIP["WIP limit 2: Building + Review combined"]
        BU
        RV
    end
```

We broke this limit once, before it was written down: on 2026-12-11, cards #9 and #11 were in Review while card #13 was in Building (3 cards). We waited for reviews before starting this card, and the Sprint 1 retrospective will look at it.

### Branches and review

- **One card, one branch, one pull request.** Branch names are `m<milestone>/<nn>-<short-name>`, for example `m1/02-domain-model`. A branch holds one coherent change that a reviewer can explain.
- Nobody commits directly to `main`. The only exception is the empty initial commit that created the branch (`cbce7be`).
- The pull request description uses the C.8 headings from `.github/pull_request_template.md` and names the brief section and the card.
- **The reviewer is the team member who did not open the pull request.** The reviewer starts from the "Review focus" list, checks the claims against the code, the briefs or GitHub's own record, and **writes what was checked**. "Looks good" alone is not a review.
- The reviewer approves or requests changes. After approval and green CI, the reviewer merges.
- When review text was drafted by the AI assistant, that is recorded in the milestone's AI assistance record, and the reviewer checks every point before posting.

### Checks

| Check | Who runs it, when | Where the result is |
|---|---|---|
| `bash scripts/check.sh`: required files and headings, starter label, no Java outside `docs/starter/`, no em dashes, relative links resolve | The author, before opening the pull request and after each fix | The pull request's "Checks run" section |
| `bash scripts/render-mermaid.sh`: every Mermaid diagram parses | The author, when a diagram is added or changed | Same |
| CI, `.github/workflows/ci.yml`: both scripts, as the jobs "Repository gate (scripts/check.sh)" and "Render Mermaid diagrams" | GitHub, on every pull request and every push to `main` | The pull request's checks; rendered SVGs kept as a run artefact |
| Branch protection on `main`, set 2026-12-11 after PR #2 | GitHub, on every merge | Repository settings: a pull request, 1 approval and both CI checks are required; a new commit dismisses an earlier approval; no force pushes; applies to admins |

**Deliberate failure and restored pass**, in practice [PR #18](https://github.com/aland-gailan/facility-reservation/pull/18) (closed without merging): removing the required README heading `## Fault tracker` made run [48875871183](https://github.com/aland-gailan/facility-reservation/actions/runs/48875871183) fail in the Repository gate; restoring it made run [48876037056](https://github.com/aland-gailan/facility-reservation/actions/runs/48876037056) pass. Details are in the evidence note (card #17, PR #19).

### Gaps and unavailable evidence

- If a figure or event only the team can supply is missing, the document says `TO FILL BY TEAM`. Nothing is invented.
- If a hosted CI run is unavailable, the author records the local result and names the missing hosted result as a gap.
- If the reviewer is unavailable, the pull request waits. Branch protection makes self-merging impossible.

### Review of this agreement

Reread at each sprint retrospective. Any change is made by pull request and reviewed like a deliverable.

## Pull request review evidence

Every review below is real and linked; nothing here is reconstructed. Every pull request was opened from Aland's account and reviewed by Shko. "AI-drafted" means the review text was drafted by this project's assistant at Aland's request and checked by Shko before posting (AI assistance record, items 7 and 8). "AI-assisted" means Shko used AI help when drafting the review himself; he reported this for PRs #8 and #14 in his [PR #16 review](https://github.com/aland-gailan/facility-reservation/pull/16#pullrequestreview-6306548244). Reviews not marked are ones nobody has reported as AI-drafted or AI-assisted.

| PR | Review (link) | Verdict | What was checked | Concrete finding | What changed |
|---|---|---|---|---|---|
| [#2](https://github.com/aland-gailan/facility-reservation/pull/2) | [comment](https://github.com/aland-gailan/facility-reservation/pull/2#issuecomment-7631316572), [approval](https://github.com/aland-gailan/facility-reservation/pull/2#pullrequestreview-6304641988) | "Looks good.", approved | Nothing stated | None | **Not a real review**: approved at 18:56:11, after the merge at 18:55:29. This is why `main` was protected |
| [#2](https://github.com/aland-gailan/facility-reservation/pull/2) | [post-merge review](https://github.com/aland-gailan/facility-reservation/pull/2#issuecomment-7632388148) (AI-drafted) | Comment | F4 traced by hand, F1, legacy grace boundary, brief match | The starter README claimed every fault came from the briefs; false for Domain B | Issue #3, fixed in PR #4 |
| [#4](https://github.com/aland-gailan/facility-reservation/pull/4) | [comment](https://github.com/aland-gailan/facility-reservation/pull/4#issuecomment-7632403619) (AI-drafted), [approval](https://github.com/aland-gailan/facility-reservation/pull/4#pullrequestreview-6305081854) | Approved | Each Brief source cell against the brief wording | None | Comment posted after the merge |
| [#6](https://github.com/aland-gailan/facility-reservation/pull/6) | [review](https://github.com/aland-gailan/facility-reservation/pull/6#pullrequestreview-6305406924) (AI-drafted) | **Changes requested** | Vision, constraints against assumptions, scope cells against the starter lines, Q1 | Scope table deferred Milestone 2 work out of Sprint 1, although Milestone 2 is Sprint 1 | Columns redefined as in or not in the slice |
| [#6](https://github.com/aland-gailan/facility-reservation/pull/6) | [re-review](https://github.com/aland-gailan/facility-reservation/pull/6#pullrequestreview-6305503354) | Approved | The corrected scope table | Point resolved | Merged |
| [#8](https://github.com/aland-gailan/facility-reservation/pull/8) | [review](https://github.com/aland-gailan/facility-reservation/pull/8#pullrequestreview-6305714229) (AI-assisted) | Approved | Story points, backlog order, AQ-05's two cases, consistency with 01 | Agreed the points; justified keeping US-02 before EN-01 | Points recorded as agreed (PR #10) |
| [#10](https://github.com/aland-gailan/facility-reservation/pull/10) | [review](https://github.com/aland-gailan/facility-reservation/pull/10#pullrequestreview-6306082946) | **Changes requested** | Time-log rows #3 and #5 against GitHub | Review times include AI-assisted reviewing, so they are not independent human effort | New "Known distortions" entry in the time log |
| [#10](https://github.com/aland-gailan/facility-reservation/pull/10) | [approval](https://github.com/aland-gailan/facility-reservation/pull/10#pullrequestreview-6306391395) | Approved | | | Merged. A second point (PR #8 "still open") was answered with GitHub's record; no change |
| [#12](https://github.com/aland-gailan/facility-reservation/pull/12) | [review](https://github.com/aland-gailan/facility-reservation/pull/12#pullrequestreview-6306087517) | Approved | Both compositions, multiplicities, conflicting walkthrough, class names, AQ-05, F2 against the starter | None; class names accepted | Merged; class names fixed from here on |
| [#14](https://github.com/aland-gailan/facility-reservation/pull/14) | [review](https://github.com/aland-gailan/facility-reservation/pull/14#pullrequestreview-6306240392) (AI-assisted) | **Changes requested** | Capacity, the Milestone 2 estimate, wireframes against the AQs and rejection reasons, scope | The 5.0 h for the rest of Milestone 2 was optimistic and not broken down | Nine rows by deliverable, 6.5 h; buffer 1.3 h |

### Featured review record: PR #14

The clearest example of a review that found a concrete improvement. Its text was AI-assisted in drafting, as Shko reported; the finding is his and it changed the plan. Laid out with the C.8 headings, which the pull request description itself uses.

#### Problem

There was no sketch of what the coordinator sees, and no plan showing the Sprint 1 slice fits the team's hours (Deliverable 1.4).

#### Change

`04-wireframes-and-plan.md`: Views A, B and C, and the C.6 iteration plan with 8 hours each, a 20% reserve and an explicit unallocated buffer.

#### Checks run

The author summed the capacity arithmetic, checked every wireframe line width and ran `bash scripts/check.sh`. The reviewer checked four review focus points. [His review](https://github.com/aland-gailan/facility-reservation/pull/14#pullrequestreview-6306240392) accepted the capacity, the wireframes against AQ-05 and the rejection reasons, and the scope, and found that "the 5 hours for the remaining Milestone 2 work seem optimistic".

#### Review focus

Whether the plan was believable. The estimate for the rest of Milestone 2 was a single line covering four brief deliverables.

#### Limits

The breakdown is still a forecast. Whether 6.5 hours is enough will only be known from the Sprint 1 time log. (Later reduced to 6.0 when the walkthrough row was removed; the Sprint 1 actuals are in the Milestone 2 Sprint 1 review.)

## What this evidence does not show

- The Definition of Done and the team agreement were agreed when Shko approved [PR #16](https://github.com/aland-gailan/facility-reservation/pull/16) (merged 2026-12-11 21:23 UTC). No separate meeting record exists.
- Several review texts were drafted or assisted by AI (marked above: three AI-drafted, two AI-assisted). They show that Shko checked and posted the points, not that he found them unaided. Labels rest on what the assistant drafted and what Shko reported; nobody can show that an unmarked review had no other help.
- The deliberate failure showed one kind of gate failure (a missing heading) on hosted CI, not every kind.
- No code was run. The checks verify the structure of the documents, not the correctness of the design.
