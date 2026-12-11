# ADR-001: Four-layer packages with domain-owned ports

Date: 2026-12-12
Status: proposed (accepted when the Milestone 3 pull request is approved)

Appendix C.5. Milestone 3, Deliverable 3.4.

## Context

By Sprint 2 the design has rules (policies, periods, lifecycle states), one use-case class (`FacilityCoordinator`), and five kinds of outside system: memory storage, the clock, email, an audit file and the legacy Staff/Club Directory over HTTP. The forces:

- The rules must stay testable without any of those systems (Milestone 2 test doubles).
- The legacy directory is unreliable and returns raw codes; its quirks must not reach the rules (Milestone 3, 3.1).
- CR-01 (Milestone 4) will add a clearance file and a feature flag. The design should absorb it by adding classes, not by editing the rules.
- The delivery is design only, so the rule "the domain depends on nothing" must be checkable without Java imports.

What must not change: Milestone 1 to 3 class names, the policy contract (pure, never throws) and the acceptance examples.

## Decision

We organise every class into four packages, `ui`, `application`, `domain` and `infrastructure`, with dependencies allowed only as in the [permitted-dependency matrix](milestone-3/03-layered-package-architecture.md#permitted-dependency-matrix): `ui` may use `application` and `domain`, and only the composition root may use `infrastructure`; `application` uses `domain`; `infrastructure` uses `domain`; `domain` uses nothing outside itself.

All ports (`ReservationRepository`, `TimeSource`, `NotificationSender`, `OrganiserDirectory`, `AuditLog`) are owned by `domain`, and every outside system is reached through an `infrastructure` class that implements one of them. Objects are wired only in `FacilityReservationApp`.

We record every class-to-class dependency in `docs/architecture/dependencies.csv`, and `scripts/check.sh` fails CI if any row breaks the matrix.

## Alternatives considered

- **Two layers (domain plus everything else).** Simpler, but the use-case ordering in `FacilityCoordinator` and the console would mix, and there would be no place that is allowed to know both the rules and the technology except the domain itself.
- **Ports owned by `infrastructure`** (the domain imports the adapter's interface). Not chosen: the domain would depend on the package that changes most often (I = 0.90), breaking SDP, and CR-01's file adapter would force a domain change.
- **Package by feature** (`reservation`, `lifecycle`, `directory`). Reasonable for a larger system, but the brief asks for the four layers, and with one use-case class the feature packages would each hold two or three classes.
- **No automated check, only review.** Not chosen: review alone missed things in Sprint 0 (the evidence table in Milestone 1, `05`), and the brief asks for a check.

## Consequences

Benefits:

- Rules are tested with doubles only (T-01 to T-38); no test needs HTTP, files or email.
- Changing the email provider, storage or directory changes one `infrastructure` class and one line in the composition root.
- CR-01 can add `ApprovalGate`, its port and a file adapter without editing `domain` rules (to be shown in Milestone 4's footprint diagram).
- A forbidden dependency turns CI red, with the offending row named.

Costs:

- More interfaces and one more indirection for every outside call.
- The CSV must be kept in step with the diagrams by hand; a forgotten row is invisible to the check.
- `domain` holds many concrete value types, so by the abstractness metric it is only partly abstract (A = 0.27); we accept this (see SAP in 3.3).

Still unsolved: whether `FacilityCoordinator` should split into one class per use case if more operations arrive.

## Validation and review

Verification: `scripts/check.sh` check 6 passes on `dependencies.csv`, and it failed on a deliberately added forbidden row, then passed again when the row was removed ([Sprint 2 retrospective](milestone-3/04-sprint-2-retrospective.md#deliberate-dependency-violation)). Review: Shko approved the Milestone 3 pull request ([#29](https://github.com/aland-gailan/facility-reservation/pull/29), 23:06 UTC on 2026-12-11) without written text, then posted a [review after merge](https://github.com/aland-gailan/facility-reservation/pull/29#pullrequestreview-6308321086) (23:28 UTC, AI-assisted in drafting) that checked every arrow against the matrix and the CSV and found no violation; it found a missing no-show rule in the lifecycle. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Revisit triggers

- A second front end (for example a web API) is added: check whether `application` should split by use case.
- Real code is written: replace the CSV check with an import check (for example ArchUnit) on the same matrix.
- A package's instability or the CSV row count grows enough that the CSV is no longer kept up to date in reviews.

## What this evidence does not show

- No code exists, so no compiler or import checker enforces the layers; check 6 checks the CSV, and the CSV is only as complete as the team keeps it.
- Package metrics (I, A) are computed from the CSV rows, not from real imports.
