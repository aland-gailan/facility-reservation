# University Room and Facility Reservation System

SE506 Object Oriented Development and Agile Practices, University of Kurdistan Hewler (UKH). Module Leader: Dr. Polla Abdulhamid Fattah.

This repository is our team project for **Domain B: University Room and Facility Reservation System**. Campus coordinators book seminar rooms, labs and halls for organisers (Student Club and Academic Department). Rules govern active booking quotas, booking duration caps and non-overlapping room schedules.

| Team member | GitHub |
|---|---|
| Aland Gailan | [@aland-gailan](https://github.com/aland-gailan) |
| Shko Jabbar Jawhar | [@ShkoJ](https://github.com/ShkoJ) |

The brief asks for teams of 3 to 4. We are a team of two; Milestone 1 records this as a constraint.

## Delivery mode: design only

Dr. Polla allows design instead of code, and we deliver no Java implementation. The repository holds Markdown documents with Mermaid diagrams, a repository check script and a CI workflow.

- Tests are **specified** in tables (Arrange, Act, Assert, State afterwards). No test has been run.
- The only Java files are the two starter listings in [docs/starter/](docs/starter/README.md): the "before" that we diagnose. Short Java snippets inside documents are labelled "design listing, not compiled".

## Where to start

You need `git` and `bash` (macOS or Linux; on Windows use Git Bash or WSL).

```bash
git clone https://github.com/aland-gailan/facility-reservation.git
```

```bash
cd facility-reservation
```

```bash
bash scripts/check.sh
```

The last line of the output is `PASS: all repository checks passed.` when the repository is healthy.

Then read, in this order:

1. [docs/starter/README.md](docs/starter/README.md): the starting product and its numbered faults `F1` to `F14`.
2. The milestone documents in the table below, as they are added.

## Repository layout

| Path | Contents |
|---|---|
| `README.md` | This file: how to navigate the repository, and the fault tracker |
| `docs/starter/` | The two starter listings we diagnose, and the fault catalogue |
| `docs/milestone-1/` to `docs/milestone-4/` | One folder per milestone, file names exactly as the briefs suggest |
| `docs/ai-assistance/` | One AI assistance record (Appendix C.13) per milestone |
| `docs/time-log.md` | Hours per card, from GitHub timestamps, logged when a card reaches Done |
| `docs/traceability.md` | Story to acceptance examples, test specifications, classes and starter faults |
| `scripts/check.sh` | The repository gate, run locally and in CI |
| `scripts/required-headings.txt` | The files and headings the gate requires |
| `scripts/render-mermaid.sh` | Renders every Mermaid diagram, so a diagram that does not parse fails CI |
| `.github/workflows/ci.yml` | The GitHub Actions workflow |
| `.github/pull_request_template.md` | Pull request description headings (Appendix C.8) |

## Milestone documents

Each milestone also has a Moodle PDF in `submissions/`, built with `bash scripts/build-pdf.sh <n>`.

| Milestone | Documents | Status |
|---|---|---|
| 1 | [docs/milestone-1/01-vision-and-scope.md](docs/milestone-1/01-vision-and-scope.md) | Added (Deliverable 1.1) |
| 1 | [docs/milestone-1/02-initial-domain-model.md](docs/milestone-1/02-initial-domain-model.md) | Added (Deliverable 1.2) |
| 1 | [docs/milestone-1/03-backlog-and-acceptance.md](docs/milestone-1/03-backlog-and-acceptance.md) | Added (Deliverable 1.3) |
| 1 | [docs/milestone-1/04-wireframes-and-plan.md](docs/milestone-1/04-wireframes-and-plan.md) | Added (Deliverable 1.4) |
| 1 | [docs/milestone-1/05-team-agreements-and-dod.md](docs/milestone-1/05-team-agreements-and-dod.md) | Added (Deliverable 1.5) |
| 1 | [docs/milestone-1/evidence-note.md](docs/milestone-1/evidence-note.md) | Added (C.9 evidence note: passing run, deliberate failure, restored pass) |
| 2 | [01](docs/milestone-2/01-smells-and-solid-model.md), [02](docs/milestone-2/02-interfaces-and-dip.md), [03](docs/milestone-2/03-tdd-and-test-doubles.md), [04](docs/milestone-2/04-sprint-1-retrospective.md) | Added (Deliverables 2.1 to 2.4) |
| 3 | [01](docs/milestone-3/01-adapter-and-creational-patterns.md), [02](docs/milestone-3/02-strategy-and-state-models.md), [03](docs/milestone-3/03-layered-package-architecture.md), [04](docs/milestone-3/04-sprint-2-retrospective.md), [ADR-001](docs/ADR-001-layered-architecture.md), [dependencies.csv](docs/architecture/dependencies.csv) | Added (Deliverables 3.1 to 3.4) |
| 4 | [01](docs/milestone-4/01-legacy-characterisation-and-seam.md), [02](docs/milestone-4/02-flow-metrics-and-change-impact.md), [03](docs/milestone-4/03-boundary-tests-flag-and-cicd.md), [04](docs/milestone-4/04-sprint-3-retrospective.md), [ADR-002](docs/ADR-002-injected-change-and-flag.md) | Added (Deliverables 4.1 to 4.3) |

## How we work

- Board: a GitHub Projects board linked to this repository, with the columns Backlog, Ready, Building, Review, Done.
- **One card, one branch, one pull request.** Branches are named after the milestone and card, for example `m1/02-domain-model`.
- Nobody commits directly to `main`. The only commit made on `main` without a pull request is the empty initial commit that created the branch, so the first pull request had a base.
- Every pull request uses the description headings in `.github/pull_request_template.md` and names the brief section it answers.
- The teammate who did not write a change reviews it on GitHub before it is merged. The full policy (board, WIP limit 2 across Building and Review, Definition of Done) is in [05-team-agreements-and-dod.md](docs/milestone-1/05-team-agreements-and-dod.md).

## Running the checks

`bash scripts/check.sh` runs five checks and exits with code 1 if any fails:

1. **Required files and headings.** Every line of `scripts/required-headings.txt` names a file, or a file and an exact heading line, that must exist. Each pull request that adds a deliverable adds its own lines.
2. **Starter label.** Each listing in `docs/starter/` starts with the reconstruction label.
3. **Design only.** No `.java` file exists outside `docs/starter/`.
4. **Writing style.** No em dash appears in any text file.
5. **Links.** Every relative link in a Markdown file points to a file that exists.

`bash scripts/render-mermaid.sh` extracts every Mermaid block and renders it to SVG with `@mermaid-js/mermaid-cli`. It needs Node.js 18 or later and downloads the renderer on its first run.

CI (`.github/workflows/ci.yml`) runs both scripts on every pull request and on every push to `main`, as two jobs: **Repository gate** and **Render Mermaid diagrams**. The rendered SVGs are kept as a run artefact.

## Building the Moodle PDF

`bash scripts/build-pdf.sh 1` builds `submissions/SE506-Milestone-1-Domain-B.pdf` from the checked-out commit: a cover (title, module, team, repository link, commit), a contents list with page numbers, every Milestone 1 document with its Mermaid diagrams rendered, and, for Milestones 1, 2 and 4, the starter files they diagnose as appendices. The cover states that the documents were drafted with AI; the detailed records are in `docs/ai-assistance/`. This README, the traceability table and the time log also stay in the repository only. Links point inside the PDF where the target is included, otherwise to GitHub at the same commit. A very wide diagram gets its own page, turned sideways.

It needs Node.js 20, Google Chrome's headless build (installed by Puppeteer) and `python3` with PyMuPDF, which reads the page numbers for the contents list. The first run installs `marked`, `mermaid` and `puppeteer` into `.pdf-tools/`, which is ignored by Git and by `scripts/check.sh`. Add `--draft` to mark a build that is not from `main`. The PDF is a package of the repository at one commit; the repository remains the main submission.

## Fault tracker

The faults are numbered in the [fault catalogue](docs/starter/README.md#fault-catalogue). This table shows where each one is planned to be addressed and, once a pull request is merged, where it was addressed. "Planned" is an intention, not evidence.

| Fault | Starter file | Short description | Milestone 1 | Milestone 2 | Milestone 3 | Milestone 4 |
|---|---|---|---|---|---|---|
| F1 | `FacilityCoordinator` | Internal mutable list returned by a public getter | Fixed in design: [02](docs/milestone-1/02-initial-domain-model.md#diagnosis-of-the-starter) |  |  |  |
| F2 | `FacilityCoordinator` | `Reservation` has public mutable fields | Fixed in design: [02](docs/milestone-1/02-initial-domain-model.md#diagnosis-of-the-starter) |  |  |  |
| F3 | `FacilityCoordinator` | No confirmation value object | Fixed in design: [02](docs/milestone-1/02-initial-domain-model.md#diagnosis-of-the-starter) |  |  |  |
| F4 | `FacilityCoordinator` | No interval invariant (equal or reversed start and end accepted) | Fixed in design: [02](docs/milestone-1/02-initial-domain-model.md#diagnosis-of-the-starter) |  |  |  |
| F5 | `FacilityCoordinator` | Room rules, quotas, conflicts and console output in one method | Partly, in design: [02](docs/milestone-1/02-initial-domain-model.md#diagnosis-of-the-starter) | Fixed in design: [M2 01](docs/milestone-2/01-smells-and-solid-model.md#responsibility-allocation) (policies, ports) |  |  |
| F6 | `FacilityCoordinator` | Organiser type is a raw `String` |  | Fixed in design: [M2 01](docs/milestone-2/01-smells-and-solid-model.md#responsibility-allocation) (`OrganiserCategory`) |  |  |
| F7 | `FacilityCoordinator` | Limits are magic numbers inside `if` branches |  | Fixed in design: [M2 01](docs/milestone-2/01-smells-and-solid-model.md#responsibility-allocation) (named limits) |  |  |
| F8 | `FacilityCoordinator` | Calls `LocalDateTime.now()` directly |  | Fixed in design: [M2 02](docs/milestone-2/02-interfaces-and-dip.md#client-owned-ports) (`TimeSource`) |  |  |
| F9 | `LegacyOvertimePenaltyReport` | Reads the system clock, including inside the loop |  |  |  | Seam, step 1: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F10 | `LegacyOvertimePenaltyReport` | Hardcoded penalty rates and grace periods |  |  |  | Named constants, step 6: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F11 | `LegacyOvertimePenaltyReport` | Rate branches written twice |  |  |  | Extract Method, steps 2 and 3: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F12 | `LegacyOvertimePenaltyReport` | `else` charges any other category a default rate (SD-01) |  |  |  | Pinned (CH-09) and logged as SD-01 ([#32](https://github.com/aland-gailan/facility-reservation/issues/32)), not fixed |
| F13 | `LegacyOvertimePenaltyReport` | Table formatting in the same method as the calculation |  |  |  | Extract Method and Class, steps 5 and 7: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F14 | `LegacyOvertimePenaltyReport` | `double` used for money |  |  |  | Identified; deferred as a behaviour change: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F15 | `LegacyOvertimePenaltyReport` | Locale-dependent number formatting (found by characterisation) |  |  |  | Identified; deferred: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |
| F16 | `LegacyOvertimePenaltyReport` | A null category crashes the report (found by characterisation, CH-12) |  |  |  | Pinned (CH-12); deferred: [M4 01](docs/milestone-4/01-legacy-characterisation-and-seam.md#refactoring-sequence) |

## What this evidence does not show

- No code was run. The starter listings were compiled once with `javac --release 17` to confirm they are valid Java; nothing else in this repository is executable apart from the check scripts.
- The hosted CI checks documents only: files, headings, labels, writing style, links and diagram syntax. It does not judge whether a design is correct; reviews do that.
- A green gate shows that required headings exist, not that the text under them is complete.
