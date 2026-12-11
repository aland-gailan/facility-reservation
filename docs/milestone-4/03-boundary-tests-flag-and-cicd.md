# Milestone 4, Deliverable 4.3: Boundary contract tests, feature flag rollout and the CI/CD pipeline

Domain B: University Room and Facility Reservation System. Sprint 3. Textbook alignment: Chapter 13. Design only: every test is a specification; none was run.

## Where each brief requirement is answered

| Brief requirement (Deliverable 4.3) | Where it is answered |
|---|---|
| At least 8 boundary contract tests against the real file adapter and the real directory client | [Boundary contract tests](#boundary-contract-tests) (13 cases) |
| Why mocking the parser or HTTP client defeats a boundary test | [Why not mock the parser or the HTTP client](#why-not-mock-the-parser-or-the-http-client) |
| Four end-to-end journeys, flag OFF and ON | [End-to-end journeys](#end-to-end-journeys) |
| Rollback and flag retirement plan | [Rollback plan](#rollback-plan), [Flag retirement plan](#flag-retirement-plan) |
| Five-stage pipeline with the brief's stage names | [Five-stage pipeline](#five-stage-pipeline) |
| CI versus continuous delivery versus continuous deployment | [CI, continuous delivery and continuous deployment](#ci-continuous-delivery-and-continuous-deployment) |
| ADR-002 | [`docs/ADR-002-injected-change-and-flag.md`](../ADR-002-injected-change-and-flag.md) |

## The two real boundaries

**Guest Clearance Register** (`FileClearanceRegisterAdapter`, infrastructure, implements `ClearanceRegister`). A UTF-8 CSV file, one header line, then one record per line:

```text
organiser_id,room_id,date,status,expires_on
GUEST-7,SR-101,2027-02-15,APPROVED,2027-03-01
```

`find(organiserId, roomId, date)` returns `Optional<GuestClearance>`; `GuestClearance.isValidFor(date)` is true when the status is `APPROVED` and `date` is on or before `expires_on` (the expiry date is inclusive); it throws `RegisterUnavailableException` when the file is missing, unreadable, or any line is malformed. A malformed file is never read as "no record": the whole register is untrusted (fail closed).

**Legacy Staff/Club Directory** (`HttpLegacyDirectoryClient` behind `LegacyDirectoryAdapter`, Milestone 3). Contract as in [3.1](../milestone-3/01-adapter-and-creational-patterns.md#translation-and-failure-contract), now including `CAT=EXT` for external guests.

## Boundary contract tests

File cases use the **real** `FileClearanceRegisterAdapter` on a real temporary file written by the test. Directory cases use the **real** `HttpLegacyDirectoryClient` and `LegacyDirectoryAdapter` against a small local HTTP stub server on a real socket (it returns fixed status codes and bodies, or delays), so the HTTP library, timeouts and parsing all run.

| ID | Boundary | Arrange | Act | Assert |
|---|---|---|---|---|
| BT-01 | Register | File with header and `GUEST-7,SR-101,2027-02-15,APPROVED,2027-03-01` | `find("GUEST-7", "SR-101", 2027-02-15)` | Clearance present, status `APPROVED`, expires 2027-03-01 |
| BT-02 | Register | Same record with `expires_on` 2027-02-14 | `find(...)` for 2027-02-15 | Clearance present with `isValidFor(2027-02-15)` false (expired); the gate gives `CLEARANCE_EXPIRED` |
| BT-03 | Register | Same record with status `REVOKED` | `find(...)` | Present, `REVOKED`; the gate gives `CLEARANCE_REVOKED` |
| BT-04 | Register | Valid file, record for room LAB-204 only | `find("GUEST-7", "SR-101", 2027-02-15)` | `Optional.empty()`; the gate gives `CLEARANCE_MISSING` |
| BT-05 | Register | No file at the configured path | `find(...)` | Throws `RegisterUnavailableException`; never empty |
| BT-06 | Register | Valid header, one line `GUEST-7;SR-101;2027-02-15` (wrong separator) | `find(...)` | Throws `RegisterUnavailableException` naming line 2 |
| BT-07 | Register | A line with 6 fields | `find(...)` | Throws `RegisterUnavailableException` (wrong field count) |
| BT-08 | Register | A line with date `2027-02-30` or status `MAYBE` | `find(...)` | Throws `RegisterUnavailableException`; a bad value is not skipped |
| BT-13 | Register | Record `GUEST-7,SR-101,2027-02-15,APPROVED,2027-02-15` (expires on the booking date) | `find(...)` for 2027-02-15, then the gate | Clearance present and `isValidFor(2027-02-15)` **true**: `expires_on` is inclusive, so the gate lets the request through to the policy. Added after the #33 review (issue #37) |
| BT-09 | Directory | Stub returns `200`, body `CAT=EXT` | `categoryOf("GUEST-7")` | `Optional.of(EXTERNAL_GUEST)` |
| BT-10 | Directory | Stub returns `404` | `categoryOf("NOBODY")` | `Optional.empty()` |
| BT-11 | Directory | Stub waits 5 s (client timeout 2 s) | `categoryOf("GUEST-7")` | Throws `DirectoryLookupException(PROVIDER_UNAVAILABLE)` within about 2 s; never empty |
| BT-12 | Directory | Stub returns `503` | `categoryOf("GUEST-7")` | Throws `DirectoryLookupException(PROVIDER_UNAVAILABLE)`; never empty |

## Why not mock the parser or the HTTP client

A boundary test exists to find out whether our code and the outside thing agree: the real file format, the real character encoding, the real HTTP status handling and the real timeout. If the test mocks the CSV parser or the HTTP client, it only checks that our code agrees with **our own idea** of the outside thing, which is the idea we already wrote into the adapter. A wrong separator (BT-06), a date that does not exist (BT-08) or a timeout that is never triggered (BT-11) would all pass against a mock that returns what we expected, and fail in production (textbook section 13.9). Mocks stay in the fast unit suite (Milestone 2 doubles); boundary tests use the real adapter against a real file and a real socket.

## End-to-end journeys

Each journey runs the whole system through the composition root, with the real file adapter, the directory stub server and the real configuration file. "Now" is fixed at 2027-02-15 08:00. RES-1 (SR-101, 10:00 to 12:00, `CLUB-ROBOTICS`) is stored at the start of each journey.

| Journey | Arrange | Act | Expected outcome | State afterwards |
|---|---|---|---|---|
| **J-1: Flag OFF** | `guest.booking.enabled=false` (default); the register file is **deleted** | (a) `CLUB-ROBOTICS` reserves LAB-204 13:00 to 14:00. (b) `GUEST-7` (directory `CAT=EXT`) reserves SR-101 13:00 to 15:00 | (a) `confirmed`, existing tiers work as before. (b) `rejected(GUEST_BOOKING_DISABLED)`, and the register is **never opened** (the missing file causes no error, which proves the flag is checked first) | RES-1 and the new club booking; no guest booking |
| **J-2: Flag ON, valid clearance** | Flag ON; register has `GUEST-7,SR-101,2027-02-15,APPROVED,2027-03-01` | `GUEST-7` reserves SR-101 13:00 to 15:00 | `confirmed`; notice sent once | RES-1 and the guest booking (RES-2) |
| **J-3: Flag ON, missing, expired or over limit** | Flag ON; three cases: (a) no record for SR-101; (b) record expired 2027-02-14; (c) valid record, but `GUEST-7` already holds 1 active reservation | `GUEST-7` reserves SR-101 13:00 to 15:00 | (a) `rejected(CLEARANCE_MISSING)`; (b) `rejected(CLEARANCE_EXPIRED)`; (c) `rejected(QUOTA_REACHED)` from `ExternalGuestPolicy`. Zero notices | **Unchanged** in each case |
| **J-4: Flag ON, corrupted register** | Flag ON; register file has a malformed line (as BT-06) | `GUEST-7` reserves SR-101 13:00 to 15:00; then `CLUB-ROBOTICS` reserves LAB-204 13:00 to 14:00 | Guest: `rejected(REGISTER_UNAVAILABLE)`, no exception, no crash (**fails closed**). Club: `confirmed` (other categories never read the register) | RES-1 and the club booking; nothing corrupted |

Order of checks for a guest request: details, room, period, past date, directory category, **flag**, **clearance gate**, policy (1 active, at most 1440 minutes), conflict. The flag comes before the gate, so with the flag OFF the file is never touched.

## Rollback plan

- **How:** set `guest.booking.enabled=false` in the configuration file `config/features.properties`. `PropertiesFeatureFlags` reads the file on each check, so the change takes effect on the next request. **No redeploy and no code change.**
- **What happens to existing guest bookings:** they stay stored and keep their lifecycle; only new guest requests are refused with `GUEST_BOOKING_DISABLED`. Cancelling them is a separate, manual decision.
- **Who and when:** the facilities office or operations, at once, if a clearance problem is reported (for example SD-01 charges, a wrong register file, or repeated `REGISTER_UNAVAILABLE`).
- **Check after rollback:** run J-1 against the live configuration.

## Flag retirement plan

When the requirement owner decides guest booking is permanent:

1. Remove the flag check from `GuestClearanceGate` and the `FeatureFlags` dependency from it.
2. Delete `GUEST_BOOKING_DISABLED` from `RejectionReason` and the property from `config/features.properties`.
3. Delete journey J-1(b) and any unit test that only exists to check the flag; keep J-1(a) as a regression journey for the other categories.
4. Delete `FeatureFlags` and `PropertiesFeatureFlags` if no other flag uses them, and their rows from `dependencies.csv`.
5. Record the retirement in ADR-002 (status: superseded by the decision to make guest booking permanent).

## Five-stage pipeline

```mermaid
flowchart LR
    S1["Stage 1<br/>Compile and Architecture<br/>Dependency Check"] --> S2["Stage 2<br/>Fast Unit Suite"]
    S2 --> S3["Stage 3<br/>Boundary and Contract<br/>Integration Suite"]
    S3 --> S4["Stage 4<br/>End-to-End Journey<br/>Verification with Flag OFF/ON"]
    S4 --> S5["Stage 5<br/>Release Artefact and<br/>Evidence Packaging"]
```

| Stage | Runs | Fails when | Our repository today (design only) |
|---|---|---|---|
| **1. Compile and Architecture Dependency Check** | `javac --release 17` on `src/`; the package-matrix check | A compile error, or a forbidden dependency | **Implemented** for what we have: `scripts/check.sh` (check 6 enforces the matrix from `dependencies.csv`) and the Mermaid render job, on every pull request |
| **2. Fast Unit Suite** | T-01 to T-38 with doubles; no files, no network; seconds | Any unit test fails | Specified only (Milestones 2 and 3); no code to run |
| **3. Boundary and Contract Integration Suite** | BT-01 to BT-13 with the real file adapter and the HTTP stub server | Any boundary test fails | Specified only |
| **4. End-to-End Journey Verification with Flag OFF/ON** | J-1 to J-4, the whole system, flag set per journey | Any journey's outcome or state afterwards differs | Specified only |
| **5. Release Artefact and Evidence Packaging** | Build the release artefact; collect test reports, the rendered diagrams and the milestone PDF | A stage before failed, or packaging fails | **Partly implemented:** CI keeps the rendered diagrams as a run artefact; `scripts/build-pdf.sh` builds the evidence PDF (run locally) |

Each stage runs only if the one before passed, so a cheap failure (stage 1, seconds) stops the run before the slow stages.

## CI, continuous delivery and continuous deployment

| Practice | Meaning | Here |
|---|---|---|
| **Continuous integration** | Every change is merged often into one shared branch, and an automated check runs on each change, so problems show within minutes | What we do: every pull request runs the gate; `main` is protected and requires it |
| **Continuous delivery** | Every change that passes the pipeline is kept **ready to release**; a person decides when to release | Stage 5 produces the artefact; release would be a manual step |
| **Continuous deployment** | Every change that passes the pipeline is **released automatically**, with no human step | Not used: a reservation system used by the university should have a human decision, and the feature flag gives a safer way to release CR-01 |

## What this evidence does not show

- Stages 2 to 4 cannot run: there is no code. Only stage 1 and part of stage 5 run on our CI.
- The file format, the configuration path and the stub server are design choices; no file adapter or HTTP client exists.
