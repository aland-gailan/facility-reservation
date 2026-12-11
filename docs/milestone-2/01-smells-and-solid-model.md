# Milestone 2, Deliverable 2.1: Code smells, SRP, OCP and LSP design model

Domain B: University Room and Facility Reservation System. Sprint 1. Textbook alignment: Chapter 5. Design only: no Java is implemented; listings are labelled "design listing, not compiled".

## Where each brief requirement is answered

| Brief requirement (Deliverable 2.1) | Where it is answered |
|---|---|
| At least four change pressures | [Change pressures](#change-pressures) |
| At least four structural smells in the starter coordinator | [Structural smells](#structural-smells) |
| Before and after UML class diagram | [Before](#before-the-starter), [After](#after-the-sprint-1-design) |
| Responsibility allocation table; policy split into `BookingPolicy` and concrete policies | [Responsibility allocation](#responsibility-allocation) |
| Where we stopped abstracting | [Where we stopped abstracting](#where-we-stopped-abstracting) |
| Preconditions, postconditions and invariants of the policy interface | [Policy contract](#policy-contract) |
| One concrete LSP violation and how the contract prevents it | [An LSP violation in our domain](#an-lsp-violation-in-our-domain) |

## Change pressures

A change pressure is a reason, coming from outside the code, why `FacilityCoordinator.reserve` would have to be edited (textbook section 5.1). Fault IDs refer to the [starter catalogue](../starter/README.md).

| # | Pressure | Who asks for it | Starter lines that would change |
|---:|---|---|---|
| P1 | Quotas or duration caps change for a category (for example clubs may book 4 hours) | Facilities office | 36-57 (F7) |
| P2 | A new organiser category is added (this happens: CR-01 adds `EXTERNAL_GUEST` in Milestone 4) | University management | 36-57, a new `else if` (F6, F7) |
| P3 | Messages change wording, language or channel (email instead of console) | Coordinators | 18-73, every `System.out.println` (F5) |
| P4 | The room rule changes (a room catalogue replaces the prefix check) | Estates | 21 (F7) |
| P5 | Storage changes (records must survive a restart) | Operations | 13, 71, 77-79 (F1) |
| P6 | The past-date rule must be testable on a fixed date | The team (testing) | 25 (F8) |

Five people with different reasons all edit the same method. That is the evidence for the smells below.

## Structural smells

| Smell (textbook name) | Where in the starter | Fault | Why it hurts |
|---|---|---|---|
| **Long Method** | `reserve(...)`, lines 15-75: validation, room rule, clock, quotas, conflict check, creation, messages | F5 | One change (P1 to P6) means reading and retesting all 60 lines |
| **Divergent Change** | The same method changes for P1, P2, P3, P4 and P6 | F5 | Unrelated reasons collide in one place and in one pull request |
| **Primitive Obsession** | Organiser type is a raw `String` (15, 36, 45); a period is two loose `LocalDateTime` values (15, 35) | F6, F4 | A typo or a reversed period is only found at run time, or not at all |
| **Magic Numbers** | 2, 180, 5, 480 and the room prefixes inside `if` branches (21, 37-50) | F7 | A rule change means searching for numbers; nothing names the rule |
| **Data Class with public fields** | `Reservation` (82-89) | F2 | Any caller can rewrite a stored reservation; no invariant can hold |
| **Inappropriate Intimacy** (leaked internals) | `getReservations()` returns the internal list (77-79) | F1 | Callers can add or remove reservations without any rule |
| **Hidden dependency** | `LocalDateTime.now()` (25) and `System.out` (18-73) | F8, F5 | Behaviour depends on when and where it runs; tests cannot fix either |

## Before: the starter

```mermaid
classDiagram
    direction TB
    class FacilityCoordinator {
        -List~Reservation~ reservations
        +reserve(String organiserId, String organiserType, String roomId, LocalDateTime start, LocalDateTime end) boolean
        +getReservations() List~Reservation~
    }
    class Reservation {
        +String id
        +String organiserId
        +String organiserType
        +String roomId
        +LocalDateTime start
        +LocalDateTime end
    }
    FacilityCoordinator "1" o-- "0..*" Reservation : list returned to callers
    note for FacilityCoordinator "reserve: rules, quotas, clock, conflicts\nand println in one 60-line method"
```

## After: the Sprint 1 design

Parameter types are left out of the diagram to keep it readable; they are in the listings below and in [02-interfaces-and-dip.md](02-interfaces-and-dip.md). The Milestone 1 model (`02-initial-domain-model.md`) is kept: `FacilityCoordinator`, `Reservation`, `ReservationPeriod`, `ReservationResult` and the two enumerations keep their names. Sprint 1 adds the policy split (this document) and three narrow ports ([02-interfaces-and-dip.md](02-interfaces-and-dip.md)).

**Diagram A: the policy split (SRP, OCP).**

```mermaid
classDiagram
    direction TB
    class FacilityCoordinator {
        -Map~OrganiserCategory,BookingPolicy~ policies
        +reserve(organiserId, category, roomId, start, end) ReservationResult
    }
    class BookingPolicy {
        <<interface>>
        +check(period, activeReservations) Optional~RejectionReason~
    }
    class StudentClubPolicy {
        -int MAX_ACTIVE = 2
        -long MAX_MINUTES = 180
        +check(period, activeReservations) Optional~RejectionReason~
    }
    class AcademicDepartmentPolicy {
        -int MAX_ACTIVE = 5
        -long MAX_MINUTES = 480
        +check(period, activeReservations) Optional~RejectionReason~
    }
    class OrganiserCategory {
        <<enumeration>>
        STUDENT_CLUB
        ACADEMIC_DEPARTMENT
    }
    BookingPolicy <|.. StudentClubPolicy
    BookingPolicy <|.. AcademicDepartmentPolicy
    FacilityCoordinator --> "1..*" BookingPolicy : selects by category
    FacilityCoordinator ..> OrganiserCategory : map key
```

**Diagram B: the coordinator, its ports and the domain model (DIP).**

```mermaid
classDiagram
    direction TB
    class FacilityCoordinator {
        -ReservationRepository repository
        -TimeSource timeSource
        -NotificationSender notifications
        +FacilityCoordinator(repository, timeSource, notifications, policies)
        +checkAvailability(roomId, start, end) AvailabilityAnswer
        +reserve(organiserId, category, roomId, start, end) ReservationResult
        +reservations() List~Reservation~
    }
    class ReservationRepository {
        <<interface>>
    }
    class TimeSource {
        <<interface>>
    }
    class NotificationSender {
        <<interface>>
    }
    class Reservation {
        -String id
        -String organiserId
        -OrganiserCategory category
        -String roomId
        -ReservationPeriod period
        +conflictsWith(roomId, other) boolean
    }
    class ReservationPeriod {
        -LocalDateTime start
        -LocalDateTime end
        +overlaps(other) boolean
        +durationInMinutes() long
    }
    class ReservationResult {
        +confirmed(reservation, status)$ ReservationResult
        +rejected(reason)$ ReservationResult
    }
    FacilityCoordinator --> "1" ReservationRepository
    FacilityCoordinator --> "1" TimeSource
    FacilityCoordinator --> "1" NotificationSender
    FacilityCoordinator ..> ReservationResult : creates
    ReservationRepository --> "0..*" Reservation : stores
    Reservation "1" *-- "1" ReservationPeriod
```

Changes from Milestone 1, each tied to a fault:

- The coordinator no longer holds the list; it depends on `ReservationRepository` (F1, DN-1). `reservations()` still returns a read-only copy.
- Organiser category is the enumeration `OrganiserCategory`, not a `String` (F6). An unknown category cannot be passed in; text from outside is translated at the edge (Milestone 3 directory adapter).
- Limits are named constants inside one policy class per category (F7).
- `TimeSource` replaces `LocalDateTime.now()` (F8). `NotificationSender` replaces `System.out` (F5).
- `ReservationResult.confirmed` now also carries the notification outcome ([failure policy](02-interfaces-and-dip.md#notification-failure-policy)).

## Responsibility allocation

| Responsibility | Starter (all in `reserve`) | After | Reason |
|---|---|---|---|
| Check required details are present | 17-20 | `FacilityCoordinator` | Input to every rule; the coordinator owns the request |
| Room code rule | 21-24 | `FacilityCoordinator.isKnownRoom` (unchanged rule) | One rule, one line; no second room rule exists yet (see where we stopped) |
| Valid period (start before end) | Missing (F4) | `ReservationPeriod` constructor | The object that holds the values keeps the invariant (I1) |
| Past-date rule | 25-28 with `now()` | `FacilityCoordinator`, reading `TimeSource.now()` | Same rule for every category; time comes from a port |
| Quota and duration cap per category | 36-57 | `StudentClubPolicy`, `AcademicDepartmentPolicy` behind `BookingPolicy` | Changes for P1 and P2 land in one class each |
| Choosing the policy | `if / else if` on a string | The policy map, built once in the composition root | Adding a category adds a map entry, not a branch (OCP) |
| Conflict detection | 58-63 | `Reservation.conflictsWith`, using `ReservationPeriod.overlaps` | Unchanged from Milestone 1 |
| Storing and reading reservations | The list field | `ReservationRepository` | Storage can change (P5) without touching rules |
| Telling the organiser | `System.out.println` | `NotificationSender`, called once after storing | Channel can change (P3) without touching rules |
| Building the outcome | `boolean` and text | `ReservationResult` | The caller gets a value it can check (F3) |

**OCP in one sentence:** a new category (P2) is a new `BookingPolicy` class and one new map entry in the composition root; `FacilityCoordinator` is not edited. Milestone 4 tests this claim with CR-01.

## Where we stopped abstracting

Textbook section 5.7: abstract where change has been seen or is announced, not everywhere.

| Considered | Decision | Why |
|---|---|---|
| `BookingPolicy` per category | **Abstracted** | Two categories exist and a third is announced (CR-01) |
| A `RoomRule` interface for the room-code check | **Not abstracted** | One rule, one line, no second rule requested. Revisit when a room catalogue arrives (P4) |
| A `ConflictDetector` strategy | **Not abstracted** | The conflict rule is the same for every room and category; `Reservation.conflictsWith` is enough |
| A rule-engine (list of generic `Rule` objects) | **Rejected** | It would hide the order of checks that AQ examples depend on and make every rejection reason harder to trace |
| A `PastDatePolicy` | **Not abstracted** | Same for all categories; one comparison against `TimeSource` |

## Policy contract

`BookingPolicy` answers one question: may this organiser category hold one more reservation of this length? Design listing, not compiled:

```java
// Design listing, not compiled.
public interface BookingPolicy {
    /**
     * Pre:  period is a valid ReservationPeriod (non-null, start before end);
     *       activeReservations >= 0 is the organiser's count of active reservations,
     *       not including this request.
     * Post: returns Optional.empty() if the request is within this category's quota
     *       and duration cap; otherwise exactly one of QUOTA_REACHED or DURATION_TOO_LONG.
     *       Quota is checked before duration.
     * Never throws for any input meeting the precondition. Reads no clock, file or network.
     * Changes no state: not its own, not the arguments.
     */
    Optional<RejectionReason> check(ReservationPeriod period, int activeReservations);
}
```

| Kind | Rule | Who guarantees it |
|---|---|---|
| Precondition | `period` is a valid `ReservationPeriod` | `ReservationPeriod` constructor (I1); the coordinator never builds an invalid one |
| Precondition | `activeReservations >= 0`, counted by the coordinator from the repository | `FacilityCoordinator` |
| Postcondition | Empty when within limits; otherwise exactly one reason from {`QUOTA_REACHED`, `DURATION_TOO_LONG`} | Each concrete policy |
| Postcondition | `QUOTA_REACHED` when `activeReservations >= MAX_ACTIVE`; `DURATION_TOO_LONG` when `period.durationInMinutes() > MAX_MINUTES` | Each concrete policy |
| Invariant | Pure: same inputs, same answer; no I/O, no clock, no exception, no state change | Every implementation; checked in review and by T-07 to T-12 |
| Invariant | Limits are fixed per instance (constants) | Each concrete policy |

Limits, so the boundaries in the test specifications are exact: Student Club `MAX_ACTIVE = 2`, `MAX_MINUTES = 180`; Academic Department `MAX_ACTIVE = 5`, `MAX_MINUTES = 480`. "Active" means every stored reservation of that organiser until cancellation exists (Milestone 3).

## An LSP violation in our domain

The tempting subtype, written when a "priority club" asks for longer bookings:

```java
// Design listing, not compiled. A violation, shown so that we never write it.
public final class PriorityClubPolicy implements BookingPolicy {
    private final DeanApprovalFile approvals;   // reads a file
    public Optional<RejectionReason> check(ReservationPeriod period, int active) {
        if (period.durationInMinutes() > 180 && !approvals.exists()) {
            throw new IllegalStateException("approval file missing");   // new exception
        }
        ...
    }
}
```

It breaks the contract in three ways, each of which breaks the caller:

1. **It throws** where the contract says "never throws". `FacilityCoordinator.reserve` was written to turn every policy answer into a `ReservationResult`; an exception now escapes to the caller, and no rejection reason is returned.
2. **It reads I/O**, so the same inputs can give different answers. A test that passes today fails when the file is missing.
3. **It strengthens the precondition**: it now needs a file to exist, which no caller of `BookingPolicy` knows to provide.

**How the contract prevents it.** The invariant "pure: no I/O, no exception" is written on the interface and checked in every pull-request review of a new policy. A rule that depends on an outside record does not belong in a `BookingPolicy`; it goes into a separate gate in front of the policy, with its own failure reason. Milestone 4 does exactly that for external guests (`ApprovalGate`), so `BookingPolicy` keeps its contract.

## What this evidence does not show

- No code was written or run. The diagrams and contract describe intended behaviour; the test specifications in `03-tdd-and-test-doubles.md` say how it will be checked.
- The change pressures are our reading of the brief and the starter, not interviews with facilities staff.
- "Never throws" is a design rule enforced by review; nothing automatic checks it.
