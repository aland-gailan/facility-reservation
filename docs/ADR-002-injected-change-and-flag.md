# ADR-002: External guest clearance as a separate ApprovalGate, behind a default-off flag

Date: 2026-12-12
Status: accepted (Milestone 4 pull request #33 approved and merged, 2026-12-11 23:14 UTC)

Appendix C.5. Milestone 4, Deliverable 4.3.

## Context

CR-01 adds `EXTERNAL_GUEST` organisers: at most 1 active reservation of at most 1 day, and only with an approved, non-expired clearance for that organiser, room and date, read from a file-based Guest Clearance Register. It must ship behind `guest.booking.enabled`, default OFF.

Forces:

- `BookingPolicy` promises to be pure and never throw (Milestone 2). The clearance check reads a file that can be missing or corrupted.
- The layered rule of ADR-001: the domain depends on nothing outside itself.
- The register can be wrong. A bad file must never let a guest in (fail closed), and must not stop clubs and departments from booking.
- The release must be reversible without redeploying.

## Decision

1. A new category `EXTERNAL_GUEST` and a new pure policy `ExternalGuestPolicy` (1 active, 1440 minutes) in the policy map.
2. A separate domain interface `ApprovalGate`, implemented by `GuestClearanceGate`, asked by `FacilityCoordinator` for guest requests **before** the policy. It never throws: register failures become `REGISTER_UNAVAILABLE`.
3. The register is a domain port `ClearanceRegister`, implemented by `FileClearanceRegisterAdapter` in infrastructure. Any malformed line makes the whole register unavailable.
4. A domain port `FeatureFlags`, implemented by `PropertiesFeatureFlags` reading `config/features.properties` on each check. `GuestClearanceGate` checks the flag **first**; with the flag OFF the register is never opened and the result is `GUEST_BOOKING_DISABLED`.

## Alternatives considered

- **Check the clearance inside `ExternalGuestPolicy`.** Rejected: it breaks the policy contract (I/O and exceptions), the LSP violation described in Milestone 2.
- **Skip a bad line and use the rest of the file.** Rejected: a corrupted file is untrusted as a whole; skipping could hide a revocation on the bad line.
- **A compile-time switch or a branch per release.** Rejected: turning the feature off would need a redeploy.
- **Ask the gate for every category.** Rejected: clubs and departments would then depend on the register file being readable (J-4 would fail for them).

## Consequences

Benefits:

- The footprint is small: 5 existing classes change by about 17 lines, 9 classes are new, every other class is untouched (4.2 footprint).
- Policies stay pure; the Milestone 2 tests (T-07 to T-18 and T-39) are unaffected.
- Rollback is a configuration change; with the flag OFF the system behaves exactly as in Milestone 3 for every category.

Costs:

- `FacilityCoordinator` gains one more step for guest requests.
- The register file is read on each guest request; a slow disk slows guest bookings.
- The flag adds a code path to test (J-1) until it is retired.

Still unsolved: SD-01 (the legacy report charges an unknown category 1.00 per minute) will apply to guests as soon as they can book; it needs the requirement owner's decision before the flag goes ON.

## Validation and review

Verification: specified by BT-01 to BT-13 (real file adapter, real HTTP client against a stub server) and journeys J-1 to J-4, including the corrupted-register journey that must fail closed; the new dependencies are rows in `docs/architecture/dependencies.csv` and pass check 6. Review: Shko approved the Milestone 4 pull request ([#33](https://github.com/aland-gailan/facility-reservation/pull/33), 23:14 UTC on 2026-12-11) without written text, then posted a [review after merge](https://github.com/aland-gailan/facility-reservation/pull/33#pullrequestreview-6308328403) (23:29 UTC, AI-assisted in drafting) that checked the flag-before-gate order and the real adapters in BT-01 to BT-12 (BT-13 was added because of its finding); it found no test for a clearance that expires on the booking date. Recorded by the assistant from GitHub data at Aland's request, 2026-12-12.

## Revisit triggers

- The requirement owner decides on SD-01, or on guest penalties.
- Guest booking becomes permanent: retire the flag (plan in 4.3).
- The register moves from a file to a service: replace the adapter; the gate and port stay.

## What this evidence does not show

- The gate, register adapter and flag are designed, not built; BT-01 to BT-13 and J-1 to J-4 are specifications that have never run.
- The footprint line counts are estimates from the design listings.
- SD-01 is still open, so the full cost of letting guests book (penalties) is not known.
