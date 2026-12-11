# AI assistance record: Milestone 1

One record for the whole of Milestone 1 (Sprint 0). Each card that used an assistant adds its entry under every heading, marked with the card name.

## Task
**Card: starter listings and repository gate.** Write the two starter listings (`FacilityCoordinator.java`, `LegacyOvertimePenaltyReport.java`) with exactly the faults the Milestone 1 and Milestone 4 briefs name for Domain B, number those faults, and set up the root README, `scripts/check.sh` and `.github/workflows/ci.yml`. The team owns the requirement; the briefs are the authority.

**01 vision card.** Write Milestone 1 Deliverable 1.1: vision, scope boundary table, constraints and assumptions, and two decision notes.

**03 backlog card.** Write Milestone 1 Deliverable 1.3: epics, ordered backlog with reasons, INVEST check, US-01 story card (C.2), acceptance examples AQ-01 to AQ-05 (C.3); start `docs/traceability.md`.

**02 domain model card.** Write Milestone 1 Deliverable 1.2: diagnosis of the starter by fault ID, invariants and owners, class diagram, valid and conflicting walkthroughs.

**04 wireframes and plan card.** Write Milestone 1 Deliverable 1.4: Views A, B and C, and the C.6 iteration plan for Sprint 1.

**05 team agreement card.** Write Milestone 1 Deliverable 1.5: Definition of Done (C.4), team agreement (C.7) with the board and WIP policy, and PR review evidence (C.8).

**Evidence note card.** Run the deliberate gate failure and restored pass on a practice branch, and write `docs/milestone-1/evidence-note.md` (C.9).

**Class diagram layout card.** Make the class diagram readable (`direction LR` to `direction TB`). Walkthrough notes were also drafted, then removed at the team's decision: neither the brief nor the milestone files require them.

**PDF package card.** Write a script that builds the Milestone 1 Moodle PDF from the repository, and build it from `main`.

## Tool and model
**Starter card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**01 vision card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**03 backlog card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**02 domain model card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**04 wireframes and plan card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**05 team agreement card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**Evidence note card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**Class diagram layout card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11.

**PDF package card:** Claude Code (desktop app), model Claude Opus 5.5, 2026-12-11 and 2026-12-12.

## Context given
**Starter card:** the team's project instructions file (domain decisions, fault list, working rules), the four milestone briefs, and from the textbook: Chapter 2 and its companion (`ReservationCoordinator`), Chapter 4 section 4.7, Chapter 11 and its companion (`OverdueReport`), Appendix C sections C.8 and C.13. Not shown: the textbook's `meta/` folder (the lecturer's private material) and the other team's reference submission.

**01 vision card:** the same project instructions and briefs, the merged starter and fault catalogue, and textbook Chapter 4 section 4.1.

**03 backlog card:** the briefs, the merged `01-vision-and-scope.md` and starter, and textbook Chapter 3 sections 3.6 to 3.8 and Appendix C.2 and C.3.

**02 domain model card:** the briefs, the merged starter, 01 and 03 documents, and textbook Chapter 2 (sections 2.2, 2.3, 2.6) with its companion listings.

**04 wireframes and plan card:** the briefs, documents 01 to 03, the domain model in PR #12, textbook Chapter 4 sections 4.2 and 4.4 and Appendix C.6, and the team's figure for Sprint 1: 5 hours each, then 8 hours each (Aland, 2026-12-11).

**05 team agreement card:** the briefs, the merged Milestone 1 documents, textbook sections 3.7, 4.5 and 4.6 and Appendix C.4, C.7 and C.8, the Chapter 3 companion's WIP policy, and every review and comment on PRs #2 to #14 as returned by the GitHub API. The WIP limit follows the textbook (team decision, 2026-12-11: "go with what Polla suggests").

**Evidence note card:** textbook section 4.6 and Appendix C.9, the repository, and the GitHub Actions run records.

**Class diagram layout card:** the draft Milestone 1 PDF, where the class diagram's text measured about 2.4 pt.

**PDF package card:** CLAUDE.md section 10 (cover, contents, rendered diagrams), the Milestone 1 brief's submission line, and every merged Milestone 1 file.

## Output received
**Starter card**, all in pull request "Sprint 0: starter listings, README and repository gate":

1. `docs/starter/FacilityCoordinator.java` (89 lines, faults F1 to F8): accepted.
2. `docs/starter/LegacyOvertimePenaltyReport.java` (70 lines, faults F9 to F14): accepted.
3. `docs/starter/README.md`, fault catalogue with line numbers: accepted, then corrected in issue #3 (see Changes made).
4. `README.md` with the fault tracker: accepted.
5. `scripts/check.sh`, `scripts/required-headings.txt`, `scripts/render-mermaid.sh`, `.github/workflows/ci.yml`, `.github/pull_request_template.md`: accepted.
6. A review checklist for PR #2, posted as a comment by Aland's account: used.
7. Two review comments for Shko, one for PR #2 and one for PR #4: drafted by the assistant at Aland's request, because of the compressed timeline, for Shko to check against the code and the brief before posting. What happened on 2026-12-11: the text drafted for PR #2 was first posted by Shko on PR #4 by mistake (19:24 UTC), then posted again on PR #2 (19:38 UTC) with a note saying it was moved. The text drafted for PR #4 was posted as a comment on PR #4 (19:39 UTC), after PR #4 had been approved and merged.
8. The text of Shko's review of PR #6 (changes requested, 19:50 UTC): drafted by the assistant at Aland's request, for Shko to check before posting. Its finding (the scope table deferred Milestone 2 work out of Sprint 1, although Milestone 2 is Sprint 1) was found by the assistant while re-reading its own document.

**01 vision card:** `docs/milestone-1/01-vision-and-scope.md` (vision, scope table, constraints C1 to C6, assumptions A1 to A12, open questions Q1 and Q2, DN-1 and DN-2): reviewed, see Decision.

**03 backlog card:** `docs/milestone-1/03-backlog-and-acceptance.md` and `docs/traceability.md`: reviewed, see Decision. The story points in the backlog were proposed by the assistant, not estimated by the team.

**02 domain model card:** `docs/milestone-1/02-initial-domain-model.md`, class names `ReservationPeriod`, `ReservationResult`, `AvailabilityAnswer`, `RejectionReason` (new) and the redesigned `FacilityCoordinator` and `Reservation`: reviewed, see Decision. Class names are fixed from here on (they must not change in later milestones).

**04 wireframes and plan card:** `docs/milestone-1/04-wireframes-and-plan.md`: reviewed, see Decision. The hours available are the team's; the 20% reserve (18% in the first version), the task split and the per-task hours were proposed by the assistant.

**05 team agreement card:** `docs/milestone-1/05-team-agreements-and-dod.md`: reviewed, see Decision. The Definition of Done conditions and the agreement wording were proposed by the assistant.

**Evidence note card:** the assistant made both practice commits (`2097402`, `03de339`), opened and closed draft PR #18 without merging, and wrote the evidence note: reviewed, see Decision.

**Class diagram layout card:** the one-line diagram change: reviewed, see Decision.

**PDF package card:** `scripts/build-pdf.sh`, `scripts/build-pdf.mjs`, the `.pdf-tools/` exclusion in `scripts/check.sh` and the PDF: reviewed, see Decision.

## Decision
**Starter card:** PR #2 was approved and merged by Shko on 2026-12-11 with no changes requested. The approval came after the merge and carried no written findings, so it is not counted as review evidence on its own; `main` was protected afterwards (one approval and both CI checks required before merging).

**01 vision card:** review on PR #6 requested one change (scope columns, point 3); accepted. Q1 answer (enquiry answers past periods in Sprint 1) agreed in that review.

**03 backlog card:** accepted. Shko's approving review of PR #8 (2026-12-11, 20:09 UTC; AI-assisted in drafting, as Shko reported in his PR #16 review) agreed the points, the order and AQ-05's two cases; Aland kept the points unchanged. The proposed points were therefore accepted without a separate team estimate.

**02 domain model card:** accepted. Shko's approving review of PR #12 (2026-12-11, 20:33 UTC) checked both compositions, the multiplicities, the conflicting walkthrough, the four new class names, AQ-05 and F2 against the starter.

**04 wireframes and plan card:** Shko's review of PR #14 (2026-12-11, 20:43 UTC, changes requested; AI-assisted in drafting, as Shko reported in his PR #16 review) accepted the 8 hours each, the wireframes and the scope, and found the single 5.0-hour line for the rest of Milestone 2 optimistic; accepted.

**05 team agreement card:** Shko's review of PR #16 (2026-12-11, 21:04 UTC, changes requested) agreed the Definition of Done, the WIP rule and the Ready rule, and reported that his PR #8 and PR #14 reviews were AI-assisted; accepted.

**Evidence note card:** accepted as drafted. Shko approved PR [#19](https://github.com/aland-gailan/facility-reservation/pull/19) (21:37 UTC) and merged it; the approval has no written text.

**Class diagram layout card:** accepted as drafted. Shko approved PR [#21](https://github.com/aland-gailan/facility-reservation/pull/21) (21:38 UTC) without written text; it merged through #23.

**PDF package card:** accepted as drafted. Shko approved PR [#23](https://github.com/aland-gailan/facility-reservation/pull/23) (22:17 UTC) without written text and merged it.

## Changes made
**Starter card:** issue #3. A second reading found that `docs/starter/README.md` claimed "We added no fault that the briefs do not name", which is false for Domain B: several faults come from other parts of the briefs, and F6, F11 and F14 are team additions. The sentence was replaced and a Brief source column added. A reading on `Duration.toMinutes()` truncation was also recorded.

**01 vision card:** the scope table columns now mean "in this slice" and "not in this slice", and each deferred item names its milestone and sprint, following the PR #6 review.

**03 backlog card:** none to the content. Issue #9 changed "proposed" to "agreed" for the points.

**02 domain model card:** none.

**04 wireframes and plan card:** the rest of Milestone 2 is now nine rows, one per Milestone 2 deliverable plus the walkthrough, totalling 6.5 hours instead of 5.0; selected work 11.5, unallocated 1.3. Shko now writes the smell analysis.

**05 team agreement card:** PR #8 and PR #14 reviews marked AI-assisted in the evidence table, the featured record, the time log and this record.

**Evidence note card:** none after review. The only later commit merged `main` to resolve a conflict in shared files.

**Class diagram layout card:** at Aland's request, every mention of walkthrough notes and rehearsal that the brief does not require was removed: the walkthrough notes file, the "Milestone 2 walkthrough notes and full rehearsal" row in the Sprint 1 plan (rest of Milestone 2 now 6.0 hours, selected 11.0, unallocated 1.8), and the walkthrough wording in 04 and in Definition of Done condition 10. Kept, because the brief requires them: the scenario walkthrough in 02 (Deliverable 1.2) and the slice task "Peer PR review and walkthrough rehearsal" (Deliverable 1.4).

**PDF package card:** none after review. Before review: a draft build showed the class diagram at about 2.4 pt, which led to the layout change in PR #21; the page-finding markers were removed from the final pass after they showed up in the PDF's text.

## Verification
**Starter card**, run by the assistant on 2026-12-11:

- `javac --release 17` on both starter listings: compiled with no errors. They were not run.
- `bash scripts/check.sh`: result recorded in the pull request description.
- `bash scripts/render-mermaid.sh` against a scratch file with one valid and one broken diagram: the valid one rendered and the broken one failed, so the script detects parse errors. The scratch file is not in the repository.
- Every fault line number in `docs/starter/README.md` was checked against the listing with `grep -n` and `sed -n`.

Independent of the assistant: Shko's comment on PR #4 checked each Brief source cell against the brief files, and his comment after the PR #2 merge traced F4 by hand. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

**01 vision card:** `bash scripts/check.sh` passed on the branch, with the document's headings added to the manifest. Each baseline cell of the scope table was checked against `docs/starter/FacilityCoordinator.java`. Independent of the assistant: Shko's review of PR #6 (changes requested) found the scope column problem fixed in that card; its text was drafted by the assistant at Aland's request and checked by Shko before posting (items 7 and 8).

**03 backlog card:** `bash scripts/check.sh` passed with the document's 22 headings added to the manifest; each of AQ-01 to AQ-05 was confirmed to carry all five C.3 headings (`grep -cx`). The overlap claims in AQ-02, AQ-03 and AQ-05 were checked by hand against the rule start-before-other-end. Independent of the assistant: Shko's approving review of PR #8 agreed the points, the order and AQ-05 (AI-assisted in drafting, as he reported).

**02 domain model card:** `bash scripts/render-mermaid.sh` rendered both diagrams; the class diagram was also rendered to PNG and inspected. `bash scripts/check.sh` passed. Starter line numbers cited in the diagnosis were checked against the listing. The walkthrough overlap results were checked by hand. Independent of the assistant: Shko's approving review of PR #12 checked the compositions, multiplicities and F2 against the starter.

**04 wireframes and plan card:** the capacity arithmetic (16.0, 3.2, 12.8, 11.5, 1.3, and per person) was summed row by row, again after the change to 8 hours each and after the Milestone 2 breakdown (each of the nine new rows checked with a script: Aland plus Shko equals the row total). Every ASCII wireframe line was checked to be the same width. `bash scripts/check.sh` fails on this branch only for the two links to `02-initial-domain-model.md`, which is in PR #12 and not yet merged. Independent of the assistant: Shko's review of PR #14 (changes requested, AI-assisted in drafting) found the 5.0-hour line optimistic.

**05 team agreement card:** every review link, verdict and timestamp in the evidence table was taken from `gh api .../reviews` and `.../issues/N/comments`. The AI-drafted marks follow items 7 and 8 above. `bash scripts/render-mermaid.sh` rendered the board diagram; `bash scripts/check.sh` passed. Independent of the assistant: Shko's review of PR #16 (changes requested) checked the Definition of Done and the WIP rule, and reported the AI-assisted reviews.

**Evidence note card:** run results, job names, log lines and revisions were read from `gh run view` (including `--log-failed`); the local environment from `javac -version`, `bash --version`, `node --version` and `sw_vers`; the local failure-test claim from the PR #2 description. `bash scripts/check.sh` passed. Independent of the assistant: none recorded; the approval on PR #19 has no text.

**Class diagram layout card:** `bash scripts/render-mermaid.sh` rendered the top-to-bottom class diagram with the same classes and relationships; `bash scripts/check.sh` passed. Independent of the assistant: none recorded; the approval on PR #21 has no text.

**PDF package card:** every contents entry was checked against the page it names in the built PDF (PyMuPDF); every page was searched for Mermaid errors and for text below 6 pt; the cover commit was compared with `main`. `bash scripts/check.sh` passed with `.pdf-tools/` present. Independent of the assistant: none recorded; the approval on PR #23 has no text.

## Limits
**Starter card:** the checks show that the listings compile and that the gate passes and fails as designed. They do not show that the starter is a fair "before" for Domain B; only the team's review against the briefs can show that. No hosted CI result existed when this record was written.

**01 vision card:** the assumptions are the team's; none has been confirmed by the module leader.

**03 backlog card:** no coordinator or organiser was asked about the order; the points are unconfirmed.

**02 domain model card:** the walkthrough is a hand trace; no code was run.

**04 wireframes and plan card:** the per-task hours are forecasts proposed by the assistant, not the team's own estimate until the review confirms them.

**05 team agreement card:** the assistant can say which review texts it drafted, but cannot show that the others were written without other help.

**Evidence note card:** only one kind of gate failure was demonstrated on hosted CI.

**Class diagram layout card:** none beyond the layout: Mermaid chooses where boxes go.

**PDF package card:** the PDF shows the repository at one commit; later changes are not in it unless it is rebuilt.
