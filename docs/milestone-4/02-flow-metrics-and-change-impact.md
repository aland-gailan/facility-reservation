# Milestone 4, Deliverable 4.2: Flow metrics and change-impact analysis

Domain B: University Room and Facility Reservation System. Sprint 3. Textbook alignment: Chapter 12. Design only.

## Where each brief requirement is answered

| Brief requirement (Deliverable 4.2) | Where it is answered |
|---|---|
| Measurement contract: what starts and ends lead time and cycle time | [Measurement contract](#measurement-contract) |
| Lead time, cycle time, throughput, WIP and work-item age from our board and PR timestamps | [Flow metrics](#flow-metrics) |
| Two ways velocity or commit counts mislead | [How velocity and commit counts mislead](#how-velocity-and-commit-counts-mislead) |
| Assumptions from Milestones 1 to 3 that hold or must be revised for CR-01 | [CR-01 assumptions](#cr-01-assumptions) |
| Why the clearance check is a separate `ApprovalGate` | [Why a separate ApprovalGate](#why-a-separate-approvalgate) |
| Updated UML class and package footprint diagram: untouched, changed by a few lines, new | [Change footprint](#change-footprint), [UML class and package footprint](#uml-class-and-package-footprint) |

## Measurement contract

Our sprints were **compressed working sessions** of a few hours (constraint C3), so every duration is in **hours**, computed from GitHub's own timestamps. Nothing is typed in by hand.

| Term | Starts | Ends |
|---|---|---|
| Card | A GitHub issue named on a pull request's "Board card:" line | |
| **Lead time** | The card's issue is created (it enters the board) | The card's delivering pull request is merged (Done) |
| **Cycle time** | The first commit of the card's pull request (work started) | The same merge |
| **Throughput** | Cards Done in a period, here per elapsed hour | |
| **WIP** | Cards with an open pull request (Building or Review) at the time of measurement | |
| **Work-item age** | Issue created | The time of measurement, for cards not Done |

Excluded: practice pull requests (#18, #30), which are closed without merging by design. The figures are produced by [`scripts/flow-metrics.py`](../../scripts/flow-metrics.py), which anyone can rerun with `gh`.

## Flow metrics

Measured by `scripts/flow-metrics.py`, output copied unchanged:

| Card | Title | Pull requests | Lead time (h) | Cycle time (h) | Age if not done (h) |
|---|---|---|---:|---:|---:|
| #1 | Sprint 0: starter listings, README and repository gate | #2 | 0.04 | 0.05 |  |
| #3 | Starter catalogue: say which brief each fault comes from | #4 | 0.19 | 0.17 |  |
| #5 | M1 01: vision, scope boundaries and decision notes | #6 | 0.51 | 0.49 |  |
| #7 | M1 03: backlog, story card and acceptance examples | #8 | 0.18 | 0.15 |  |
| #9 | Record the agreed story points and start the time log | #10 | 0.70 | 0.69 |  |
| #11 | M1 02: initial domain model and encapsulation fix | #12 | 0.34 | 0.31 |  |
| #13 | M1 04: wireframes and capacity-aware Sprint 1 plan | #14 | 0.76 | 0.73 |  |
| #15 | M1 05: Definition of Done, team agreement and review evidenc | #16 | 0.45 | 0.41 |  |
| #17 | M1: evidence note with deliberate failure and restored pass | #19 | 0.52 | 0.46 |  |
| #20 | M1: make the class diagram readable | #21 | 0.84 | 0.82 |  |
| #22 | M1: Moodle PDF package and its build script | #23 | 0.61 | 0.82 |  |
| #24 | M2: smells, SOLID model, interfaces and composition root (2. | #26 | 0.93 | 0.89 |  |
| #25 | M2: TDD episodes, AAA suite, test doubles, Sprint 1 review ( | #27 | 1.23 | 1.15 |  |
| #28 | M3: adapter, State lifecycle, layered packages, dependency c | #29 | 1.19 | 1.12 |  |
| #31 | M4: characterisation, flow metrics, CR-01, boundary tests, f | #33 | 1.20 | 1.11 |  |

Measured at 2026-12-11 23:17 UTC.
Done: 15 cards. Median lead time 0.61 h, median cycle time 0.69 h.
Throughput: 15 cards in 4.36 h of elapsed time (3.44 cards per hour).
WIP now (cards with an open pull request): 0.

Interpretation:

- **Sprint 0 (Milestone 1, cards #1 to #22)** has a median lead time of 0.45 h per card: the cards were small and the assistant drafted them, so the figures measure how fast a draft was reviewed, not how long the work took a person (see `docs/time-log.md`, "Known distortions").
- **Lead time is almost all review time.** Lead and cycle time differ by a few minutes per card, because each card's branch was started right after its issue was created. Waiting for review is the main cost, which matches the Sprint 1 retrospective.
- **Card #1 has a cycle time (0.05 h) longer than its lead time (0.04 h).** Its commits were made before its issue existed (the issue was created late). This is a measurement artefact, recorded rather than corrected.
- **Sprints 1 to 3 (cards #24, #25, #28, #31) took about 1.2 h each from issue to merge,** about twice a Sprint 0 card, because each held a whole milestone. All four were open at once (WIP 5 at 22:02 UTC, against our limit of 2), and they had to merge one at a time after stacked approvals were dismissed, so part of each lead time is queueing behind the card below it. WIP is 0 now that everything is merged.
- **Card #22 has a cycle time (0.82 h) longer than its lead time (0.61 h)** for the same reason as card #1: its branch included earlier commits from card #20's branch.
- An earlier run at 22:02 UTC, before Milestones 2 to 4 merged, gave 9 cards Done, median lead 0.45 h, WIP 5. The table above replaces it.

## How velocity and commit counts mislead

1. **Velocity measures estimates, not value.** Our backlog points (3, 3, 2, 5, 2, 5) were proposed by the assistant and kept by the team. Counting "points done per sprint" would reward larger estimates and say nothing about whether a reservation rule is right; a team under pressure can raise velocity by re-estimating.
2. **Commit counts measure activity, not progress.** Milestone 1 has many small commits, including merge commits that only resolved conflicts in shared files (PRs #14, #16, #19, #21). By commit count those conflict fixes look like productive work; by flow they were waiting time. Splitting one change into ten commits would also raise the count with no change in outcome.

## CR-01 assumptions

CR-01: a third organiser category, `EXTERNAL_GUEST`, may hold at most 1 active reservation of at most 1 day, only with an approved, non-expired clearance record for that organiser, room and date, from a file-based Guest Clearance Register, behind the flag `guest.booking.enabled` (default OFF).

| Assumption (where recorded) | Still holds? | For CR-01 |
|---|---|---|
| Half-open periods, conflict = same room and overlapping (DN-2, AQ-02 to AQ-04) | **Holds** | Guests use the same rule |
| Policies are pure: no I/O, never throw (Milestone 2 policy contract) | **Holds**, and must keep holding | The clearance file is I/O, so it cannot go into a policy |
| Every category has a policy in the map (composition root) | **Holds** | `EXTERNAL_GUEST` needs `ExternalGuestPolicy` |
| Only two categories exist (A3, `OrganiserCategory`) | **Revised** | The enumeration gains `EXTERNAL_GUEST` |
| The category comes from the legacy directory (Milestone 3, 3.1) | **Revised** | The directory returns a new code `CAT=EXT`; the adapter translates it |
| Every request needs only organiser, room and period to decide | **Revised** | A guest request also needs an outside record (the clearance) checked for organiser, room **and date** |
| Every rejection reason is one of the Milestone 2 and 3 values | **Revised** | New: `GUEST_BOOKING_DISABLED`, `CLEARANCE_MISSING`, `CLEARANCE_EXPIRED`, `CLEARANCE_REVOKED`, `REGISTER_UNAVAILABLE` |
| Storage in memory behind the repository (DN-1) | **Holds** | No change |
| The domain depends on nothing outside itself (ADR-001) | **Holds** | The register is reached through a new domain port, implemented in infrastructure |

## Why a separate ApprovalGate

The clearance check depends on the **request** (organiser, room, date) and on an **outside file** that can be missing, corrupted or out of date. Putting it into `BookingPolicy` would make a policy read a file and throw when the file is bad: exactly the LSP violation described in Milestone 2 (`PriorityClubPolicy`). Every caller that trusts "policies never throw" would break.

So CR-01 adds a second, separate question, asked by the coordinator **before** the policy:

```java
// Design listing, not compiled. Package domain.
public interface ApprovalGate {
    /** Empty if the request may proceed; otherwise the reason it may not. Never throws. */
    Optional<RejectionReason> check(String organiserId, String roomId, ReservationPeriod period);
}
```

`GuestClearanceGate` implements it using a new port `ClearanceRegister` (domain) and the flag port `FeatureFlags` (domain). It catches the register's failure and turns it into `REGISTER_UNAVAILABLE`, so it keeps "never throws" too. The policy stays pure; only `EXTERNAL_GUEST` requests are sent through the gate.

## Change footprint

Every class from Milestones 1 to 3, sorted into the three groups (textbook Figure 14.1).

```mermaid
flowchart TB
    subgraph U["1. Untouched"]
        direction LR
        U1["Reservation, ReservationPeriod,<br/>ReservationResult, ReservationNotice,<br/>TransitionResult, LifecycleStatus"]
        U2["ReservationState and the<br/>5 state classes"]
        U3["BookingPolicy, StudentClubPolicy,<br/>AcademicDepartmentPolicy"]
        U4["ReservationRepository, TimeSource,<br/>NotificationSender, OrganiserDirectory,<br/>AuditLog and their adapters"]
        U5["CoordinatorConsole, AvailabilityAnswer,<br/>NotificationStatus, HttpLegacyDirectoryClient"]
    end
    subgraph C["2. Changed by a few lines"]
        direction LR
        C1["OrganiserCategory<br/>+ EXTERNAL_GUEST"]
        C2["RejectionReason<br/>+ 5 values"]
        C3["LegacyDirectoryAdapter<br/>+ CAT=EXT mapping"]
        C4["FacilityReservationApp<br/>+ policy entry, gate, flags"]
        C5["FacilityCoordinator<br/>+ ask the gate for guests"]
    end
    subgraph N["3. New, added by extension"]
        direction LR
        N1["ExternalGuestPolicy"]
        N2["ApprovalGate,<br/>GuestClearanceGate"]
        N3["ClearanceRegister,<br/>GuestClearance,<br/>RegisterUnavailableException"]
        N4["FileClearanceRegisterAdapter"]
        N5["FeatureFlags,<br/>PropertiesFeatureFlags"]
    end
    C5 --> N2
    N2 --> N3
    N2 --> N5
    N4 -.->|implements| N3
    C4 --> N1
    C4 --> N4
```

### UML class and package footprint

The same change as a UML class diagram, grouped by package (textbook Figure 14.1). Fill colour marks the group: **grey untouched**, **amber changed by a few lines**, **green new**; classes also carry the stereotype `untouched`, `changed` or `new`, and the four interfaces `ApprovalGate`, `ClearanceRegister`, `FeatureFlags` (new) and `BookingPolicy` (untouched) are coloured the same way. Only the classes CR-01 touches or depends on are drawn; every other class is untouched.

```mermaid
classDiagram
    direction TB
    namespace application {
        class FacilityCoordinator {
            <<changed>>
            -Map~OrganiserCategory, BookingPolicy~ policies
            -ApprovalGate guestGate
            +reserve(organiserId, roomId, start, end) ReservationResult
        }
    }
    namespace domain {
        class OrganiserCategory {
            <<changed>>
            STUDENT_CLUB
            ACADEMIC_DEPARTMENT
            EXTERNAL_GUEST
        }
        class BookingPolicy {
            <<interface>>
            +check(period, activeReservations) Optional~RejectionReason~
        }
        class StudentClubPolicy {
            <<untouched>>
        }
        class ExternalGuestPolicy {
            <<new>>
            -MAX_ACTIVE = 1
            -MAX_MINUTES = 1440
        }
        class ApprovalGate {
            <<interface>>
            +check(organiserId, roomId, period) Optional~RejectionReason~
        }
        class GuestClearanceGate {
            <<new>>
            -FeatureFlags flags
            -ClearanceRegister register
        }
        class ClearanceRegister {
            <<interface>>
            +find(organiserId, roomId, date) Optional~GuestClearance~
        }
        class GuestClearance {
            <<new>>
            +status ClearanceStatus
            +expiresOn LocalDate
            +isValidFor(date) boolean
        }
        class FeatureFlags {
            <<interface>>
            +isEnabled(name) boolean
        }
    }
    namespace infrastructure {
        class FileClearanceRegisterAdapter {
            <<new>>
            -Path file
        }
        class PropertiesFeatureFlags {
            <<new>>
            -Path config
        }
        class LegacyDirectoryAdapter {
            <<changed>>
        }
    }
    FacilityCoordinator --> BookingPolicy : policies
    FacilityCoordinator --> ApprovalGate : guestGate
    StudentClubPolicy ..|> BookingPolicy
    ExternalGuestPolicy ..|> BookingPolicy
    GuestClearanceGate ..|> ApprovalGate
    GuestClearanceGate --> FeatureFlags
    GuestClearanceGate --> ClearanceRegister
    ClearanceRegister ..> GuestClearance : returns
    FileClearanceRegisterAdapter ..|> ClearanceRegister
    PropertiesFeatureFlags ..|> FeatureFlags
    LegacyDirectoryAdapter ..> OrganiserCategory : CAT=EXT to EXTERNAL_GUEST
    style StudentClubPolicy fill:#eeeeee,stroke:#777777
    style BookingPolicy fill:#eeeeee,stroke:#777777
    style FacilityCoordinator fill:#ffe6b3,stroke:#b37400
    style OrganiserCategory fill:#ffe6b3,stroke:#b37400
    style LegacyDirectoryAdapter fill:#ffe6b3,stroke:#b37400
    style ExternalGuestPolicy fill:#d6f5d6,stroke:#2e7d32
    style ApprovalGate fill:#d6f5d6,stroke:#2e7d32
    style GuestClearanceGate fill:#d6f5d6,stroke:#2e7d32
    style ClearanceRegister fill:#d6f5d6,stroke:#2e7d32
    style GuestClearance fill:#d6f5d6,stroke:#2e7d32
    style FeatureFlags fill:#d6f5d6,stroke:#2e7d32
    style FileClearanceRegisterAdapter fill:#d6f5d6,stroke:#2e7d32
    style PropertiesFeatureFlags fill:#d6f5d6,stroke:#2e7d32
```

Every arrow across packages points into `domain` or from `application` to `domain`, so the matrix of ADR-001 still holds; the rows are in `docs/architecture/dependencies.csv` and pass check 6. `RejectionReason` (changed, 5 values) and `FacilityReservationApp` (changed, wiring) are left out of the drawing for size; they are in the table below.

| Group | Classes | Lines changed |
|---|---|---|
| Untouched | All entities, value objects, states, existing policies, existing ports and adapters except the directory adapter, the console | 0 |
| Changed by a few lines | `OrganiserCategory` (1 value), `RejectionReason` (5 values), `LegacyDirectoryAdapter` (1 mapping), `FacilityReservationApp` (about 6 lines of wiring), `FacilityCoordinator` (one call to the gate for guest requests, about 4 lines) | about 17 |
| New | `ExternalGuestPolicy` (1 active, 1440 minutes), `ApprovalGate`, `GuestClearanceGate`, `ClearanceRegister`, `GuestClearance`, `RegisterUnavailableException`, `FeatureFlags` (domain); `FileClearanceRegisterAdapter`, `PropertiesFeatureFlags` (infrastructure) | new files |

`FacilityCoordinator` is the one rule-adjacent class that changes. The change is the order of questions (gate before policy), not a new rule inside it. New rows for every new dependency go into `docs/architecture/dependencies.csv`, and check 6 still passes.

## What this evidence does not show

- The metrics describe a compressed, AI-assisted process; they are honest numbers about that process, not a benchmark of team effort.
- Lead time for Sprints 1 to 3 includes waiting for the earlier stacked pull request to merge; it is not review effort on that card alone.
- The footprint line counts are design estimates; no code exists to count.
