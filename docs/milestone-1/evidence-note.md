# Evidence note: Aland and Shko, 2026-12-11

Appendix C.9, for Milestone 1 (Sprint 0). It collects what the repository can show, with the gaps visible. Textbook sections 4.6 and 4.7: "Passing CI result" and "Deliberate failure and restored pass".

## Repository and baseline revision

- Repository: <https://github.com/aland-gailan/facility-reservation>, branch `main`.
- Baseline revision: `6b8ac36` (`6b8ac3612417728132171b8fe2c09ae48bdd22d4`), "Merge pull request #14", 2026-12-11. It contains the starter, the gate and CI, and Milestone 1 documents 01 to 04.
- Not yet in this revision: `05-team-agreements-and-dod.md` (open in [PR #16](https://github.com/aland-gailan/facility-reservation/pull/16)) and this note.

## Implemented behaviour

None, by design. The delivery is design only (constraint C1). At this revision the repository holds:

- Two starter listings in `docs/starter/`, compiled once with `javac --release 17` and never run.
- Milestone 1 documents that specify behaviour (acceptance examples AQ-01 to AQ-05) without implementing it.
- Two executable scripts: `scripts/check.sh` (the repository gate) and `scripts/render-mermaid.sh` (diagram rendering), run locally and in CI.

## Local environment and command

- macOS 26.6.2, GNU bash 3.2.57, Node.js 20.17.0 (for `@mermaid-js/mermaid-cli`).
- Java: `javac 22.0.1`, used only with `--release 17` to compile the starter listings once.
- Command, from the repository root: `bash scripts/check.sh`.

## Local check result

At `6b8ac36`, 2026-12-11: exit status **0**, 90 `ok` lines, last line `PASS: all repository checks passed.`

## Hosted passing run

Run [48875229207](https://github.com/aland-gailan/facility-reservation/actions/runs/48875229207): **success**, both jobs ("Repository gate (scripts/check.sh)" and "Render Mermaid diagrams"). Event: push to `main`, revision `6b8ac36`, 2026-12-11 21:03 UTC.

## Deliberate failure

On the practice branch `practice/gate-failure-demo`, in draft [PR #18](https://github.com/aland-gailan/facility-reservation/pull/18), labelled "do not merge":

- Revision `2097402` renamed the required README heading `## Fault tracker` to `## Fault table`. Locally, `bash scripts/check.sh` printed `FAIL  README.md lacks heading: ## Fault tracker` and exited 1.
- Hosted run [48875871183](https://github.com/aland-gailan/facility-reservation/actions/runs/48875871183): **failure**. The job [Repository gate](https://github.com/aland-gailan/facility-reservation/actions/runs/48875871183/job/150304289963) printed `FAIL  README.md lacks heading: ## Fault tracker`, then `Process completed with exit code 1`.
- The other job, "Render Mermaid diagrams", **passed** in the same run. So the red result came from the check itself, not from a download or environment problem (textbook section 4.6).

## Restored pass

- Revision `03de339` restored the heading; `README.md` was then identical to `main`.
- Hosted run [48876037056](https://github.com/aland-gailan/facility-reservation/actions/runs/48876037056): **success**, both jobs.
- PR #18 was closed **without merging**, so the deliberate defect never reached `main`. The branch is kept so that both commits stay reachable.

## Independent review

Shko reviewed every Milestone 1 pull request on GitHub. The full record, with links, verdicts, findings and responses, is the "Pull request review evidence" table in `05-team-agreements-and-dod.md` (PR #16). In short:

- Three reviews requested changes that were made: PR #6 (scope columns), PR #10 (time-log distortion), PR #14 (Milestone 2 estimate broken down). PR #16 also requested changes (AI labels).
- PR #2 was approved only after it had been merged, so it is not counted as a review. `main` was protected after it: a pull request, one approval and both CI checks are now required.
- Some review texts were drafted by the project's AI assistant (#2, #4, #6) or AI-assisted by Shko (#8, #14). They are marked as such.

## Unresolved questions

| Question | Owner | Impact | Next decision point |
|---|---|---|---|
| Q1: should an enquiry about a past period be answered? The team says yes | Team, confirming with the module leader | Changes AQ behaviour for past periods | Milestone 2 specification of the past-date rule |
| Q2: should room codes outside `SR-`, `LAB-`, `HALL-` be refused or looked up? | Team | Changes `UNKNOWN_ROOM` handling | Before rooms outside the sample set are used |
| Should `UNAVAILABLE` name the booked period? | Team | Changes View C and the query contract | Sprint 1 planning (contract task) |

## Known limitations

- **Design only.** Nothing here shows that a design works; that would take running code, which this delivery does not include.
- **The gate checks structure, not content.** It checks files, headings, the starter label, that no Java exists outside `docs/starter/`, writing style, links and diagram syntax. A green run says nothing about whether a document is right.
- **One kind of failure was demonstrated:** a missing required heading. The other checks (label, stray Java, em dash, broken link) were shown to fail only locally, on a scratch copy, when the gate was first written (PR #2 description).
- **Timing.** Sprint 0 ran in one session on 2026-12-11. Card #1 was created after its work was done, and PR #2 was merged before it was reviewed (`docs/time-log.md`, "Known distortions").
