# Milestone 1, Deliverable 1.2: Initial object-oriented domain model and encapsulation fix

Domain B: University Room and Facility Reservation System. Sprint 0. Textbook alignment: Chapter 2 (sections 2.2, 2.3 and 2.6).

## Where each brief requirement is answered

| Brief requirement (Deliverable 1.2) | Where it is answered |
|---|---|
| Encapsulation leaks and missing domain invariants of the starter | [Diagnosis of the starter](#diagnosis-of-the-starter) and [Invariants and their owners](#invariants-and-their-owners) |
| UML class diagram with 3 to 4 core classes, visibility, attributes, signatures, association and composition | [Class diagram](#class-diagram) and [Reading the relationships](#reading-the-relationships) |
| Trace one valid and one conflicting request, naming the class that keeps each invariant true | [Scenario walkthrough](#scenario-walkthrough) |

## Diagnosis of the starter

The starter is [`FacilityCoordinator.java`](../starter/FacilityCoordinator.java); fault IDs and line numbers are in the [fault catalogue](../starter/README.md#fault-catalogue). This model fixes F1 to F4 and part of F5. F6, F7 and F8 are left to Milestone 2, as the [scope table](01-vision-and-scope.md#scope-boundary) says.

| Fault | Kind | What goes wrong in the starter | How this model fixes it |
|---|---|---|---|
| F1 | Encapsulation leak | `getReservations()` (line 78) returns the coordinator's own list: `getReservations().clear()` deletes every reservation without any check | `reservations()` returns `List.copyOf(...)`, an unmodifiable snapshot. Only the coordinator adds to its list |
| F2 | Encapsulation leak | `Reservation` has public mutable fields (lines 83 to 88) and no constructor: a stored reservation's room or times can be changed after the conflict check, and a half-filled reservation can exist | `Reservation` is immutable: private final fields, one constructor that requires every value, no setters |
| F3 | Missing value object | `reserve` returns `true` or `false` and prints text: the caller cannot read the new reservation's ID or the reason for a rejection | `reserve` returns a `ReservationResult` that is either confirmed (with the reservation) or rejected (with a `RejectionReason`), never both |
| F4 | Missing invariant | Nothing checks that `end` is after `start` (lines 35, 59): a reversed period has a negative duration, passes the caps and is stored | `ReservationPeriod` refuses to exist unless start is strictly before end. A reversed or zero-length period cannot reach the list |
| F5 (part) | Mixed responsibilities | One method holds the room rule, quotas, conflicts, record creation and console messages | The overlap rule moves to `ReservationPeriod`, the same-room-and-overlap rule to `Reservation`, the outcome to `ReservationResult`. No class prints. Quotas stay in the coordinator until Milestone 2 |

Left as they are, on purpose: F6 (organiser category is still a `String`), F7 (limits still written in the coordinator) and F8 (the coordinator still reads the system clock). Milestone 2 replaces them with an organiser category type, one booking policy per category, and an injected clock.

## Invariants and their owners

An invariant belongs to the class that has the information to keep it true (textbook section 2.2).

| ID | Invariant | Owner | How it is kept |
|---|---|---|---|
| I1 | A period has a start and an end, and the start is strictly before the end | `ReservationPeriod` | Constructor throws before the object exists. No setters |
| I2 | A reservation always has an ID, organiser, category, room and period | `Reservation` | Constructor rejects null or blank values. Fields are final |
| I3 | No two stored reservations for the same room have overlapping periods | `FacilityCoordinator` | Checks every stored reservation with `Reservation.conflictsWith` before adding a new one |
| I4 | Stored reservations change only through the coordinator's own operations | `FacilityCoordinator` | The list is private; `reservations()` returns an unmodifiable copy; `Reservation` is immutable, so copies share nothing changeable |
| I5 | An availability enquiry never changes the stored reservations | `FacilityCoordinator` | `checkAvailability` only reads the list (AQ-01 to AQ-05, "State afterwards: unchanged") |
| I6 | A result is either confirmed with exactly one reservation, or rejected with exactly one reason | `ReservationResult` | Private constructor; only the factory methods `confirmed(...)` and `rejected(...)` can create one |
| I7 | An organiser stays within the quota and duration cap of its category | `FacilityCoordinator` (moves to one `BookingPolicy` per category in Milestone 2) | Counts the organiser's stored reservations and the period's minutes before adding |

## Class diagram

Four core classes and two supporting enumerations. The diagram uses UML visibility (`+` public, `-` private); `$` marks a static method. Java types are as in Java 17 (constraint C4).

```mermaid
classDiagram
    direction LR

    class FacilityCoordinator {
        -List~Reservation~ reservations
        -int nextNumber
        +checkAvailability(String roomId, LocalDateTime start, LocalDateTime end) AvailabilityAnswer
        +reserve(String organiserId, String organiserCategory, String roomId, LocalDateTime start, LocalDateTime end) ReservationResult
        +reservations() List~Reservation~
        -isKnownRoom(String roomId) boolean
        -isRoomFree(String roomId, ReservationPeriod period) boolean
        -countFor(String organiserId) int
    }

    class Reservation {
        -String id
        -String organiserId
        -String organiserCategory
        -String roomId
        -ReservationPeriod period
        +Reservation(String id, String organiserId, String organiserCategory, String roomId, ReservationPeriod period)
        +id() String
        +organiserId() String
        +organiserCategory() String
        +roomId() String
        +period() ReservationPeriod
        +conflictsWith(String roomId, ReservationPeriod other) boolean
    }

    class ReservationPeriod {
        -LocalDateTime start
        -LocalDateTime end
        +ReservationPeriod(LocalDateTime start, LocalDateTime end)
        +start() LocalDateTime
        +end() LocalDateTime
        +overlaps(ReservationPeriod other) boolean
        +durationInMinutes() long
    }

    class ReservationResult {
        -Reservation reservation
        -RejectionReason reason
        -ReservationResult(Reservation reservation, RejectionReason reason)
        +confirmed(Reservation reservation)$ ReservationResult
        +rejected(RejectionReason reason)$ ReservationResult
        +isConfirmed() boolean
        +reservation() Optional~Reservation~
        +reason() Optional~RejectionReason~
    }

    class AvailabilityAnswer {
        <<enumeration>>
        AVAILABLE
        UNAVAILABLE
        INVALID_PERIOD
        UNKNOWN_ROOM
    }

    class RejectionReason {
        <<enumeration>>
        MISSING_DETAILS
        UNKNOWN_ROOM
        INVALID_PERIOD
        START_IN_PAST
        UNKNOWN_CATEGORY
        QUOTA_REACHED
        DURATION_TOO_LONG
        ROOM_UNAVAILABLE
    }

    FacilityCoordinator "1" *-- "0..*" Reservation : stores
    Reservation "1" *-- "1" ReservationPeriod : occupies
    ReservationResult "0..*" --> "0..1" Reservation : confirms
    ReservationResult "0..*" --> "0..1" RejectionReason : explains
    FacilityCoordinator ..> ReservationResult : creates
    FacilityCoordinator ..> AvailabilityAnswer : returns
```

### Reading the relationships

| Line in the diagram | Kind | Read from the first class | Read from the second class | Why this kind |
|---|---|---|---|---|
| `FacilityCoordinator "1" *-- "0..*" Reservation` | Composition | Each coordinator stores zero or more reservations | Each stored reservation belongs to exactly one coordinator | The coordinator creates every reservation and is the only holder of the list; a reservation does not outlive it (DN-1: in memory) |
| `Reservation "1" *-- "1" ReservationPeriod` | Composition | Each reservation occupies exactly one period | Each period object is part of exactly one reservation | The period is a value created for that reservation and never shared or replaced |
| `ReservationResult "0..*" --> "0..1" Reservation` | Association | A result refers to at most one reservation (one when confirmed, none when rejected) | A reservation may be referred to by any number of results | The result points at a reservation it does not own; the reservation lives in the coordinator |
| `ReservationResult "0..*" --> "0..1" RejectionReason` | Association | A result has at most one reason (one when rejected, none when confirmed) | A reason value may appear in many results | An enumeration constant is shared, never owned |
| `FacilityCoordinator ..> ReservationResult`, `..> AvailabilityAnswer` | Dependency | The coordinator creates and returns these | | It holds no field of either type, so this is a dependency, not an association |

Design choices worth noticing:

- **`checkAvailability` takes the raw start and end**, not a `ReservationPeriod`. That is how an equal or reversed period becomes the answer `INVALID_PERIOD` (AQ-05) instead of an exception reaching the caller: the coordinator tries to build the period and turns the refusal into an answer, before it reads any reservation.
- **`Reservation.conflictsWith(roomId, other)`** keeps "same room and overlapping" in one place. `ReservationPeriod.overlaps` knows nothing about rooms: a period cannot know which room it is for.
- **No method prints.** Wording belongs to whatever shows the result (wireframes View B and View C).
- **No setters anywhere.** To describe a different period or reservation, a caller makes a new, valid object.

A design listing of the class that keeps I1, to make the rule exact:

```java
// Design listing, not compiled.
public final class ReservationPeriod {
    private final LocalDateTime start;
    private final LocalDateTime end;

    public ReservationPeriod(LocalDateTime start, LocalDateTime end) {
        this.start = Objects.requireNonNull(start, "start");
        this.end = Objects.requireNonNull(end, "end");
        if (!start.isBefore(end)) {
            throw new IllegalArgumentException("End must be after start.");
        }
    }

    public boolean overlaps(ReservationPeriod other) {
        return start.isBefore(other.end) && other.start.isBefore(end);
    }
}
```

## Scenario walkthrough

Both scenarios use the data of the [acceptance examples](03-backlog-and-acceptance.md#acceptance-examples): Monday 15 February 2027, campus local time. "Now" is earlier that week, so no period is in the past.

### Valid request

**Given** no reservations are stored. **When** organiser `CLUB-ROBOTICS`, category `STUDENT_CLUB`, requests SR-101 from 10:00 to 12:00.

| Step | What happens | Class responsible | Invariant kept |
|---:|---|---|---|
| 1 | `reserve(...)` checks that organiser, category and room are present, and that `SR-101` is a known room code | `FacilityCoordinator` | Input to I2 |
| 2 | Builds `new ReservationPeriod(10:00, 12:00)`. Start is before end, so the object exists | `ReservationPeriod` | I1 |
| 3 | Checks that 10:00 is not before now | `FacilityCoordinator` (clock injected in Milestone 2) | Past-date rule (A5) |
| 4 | Counts stored reservations for `CLUB-ROBOTICS`: 0, below 2. Duration is 120 minutes, within 180 | `FacilityCoordinator` | I7 |
| 5 | Asks each stored reservation `conflictsWith("SR-101", period)`. There are none, so the room is free | `FacilityCoordinator` using `Reservation` | I3 |
| 6 | Creates `new Reservation("RES-1", "CLUB-ROBOTICS", "STUDENT_CLUB", "SR-101", period)` | `Reservation` | I2 |
| 7 | Adds RES-1 to its private list | `FacilityCoordinator` | I4 |
| 8 | Returns `ReservationResult.confirmed(RES-1)` | `ReservationResult` | I6 |

**State afterwards:** one stored reservation, RES-1. A caller holding the result can read RES-1's ID; a caller holding `reservations()` cannot change the list.

### Conflicting request

**Given** RES-1 is stored: SR-101, 10:00 to 12:00. **When** organiser `DEPT-CSE`, category `ACADEMIC_DEPARTMENT`, requests SR-101 from 11:00 to 13:00.

| Step | What happens | Class responsible | Invariant kept |
|---:|---|---|---|
| 1 | Details present, `SR-101` known | `FacilityCoordinator` | Input to I2 |
| 2 | Builds `new ReservationPeriod(11:00, 13:00)`: valid | `ReservationPeriod` | I1 |
| 3 | 11:00 is not in the past | `FacilityCoordinator` | Past-date rule (A5) |
| 4 | `DEPT-CSE` holds 0 reservations, below 5. 120 minutes, within 480 | `FacilityCoordinator` | I7 |
| 5 | Asks RES-1 `conflictsWith("SR-101", [11:00, 13:00))`. Same room, so RES-1 asks its period `overlaps`: 10:00 is before 13:00 **and** 11:00 is before 12:00, so **true** | `Reservation`, then `ReservationPeriod` | I3 |
| 6 | Returns `ReservationResult.rejected(ROOM_UNAVAILABLE)`. **No `Reservation` object is created** and nothing is added | `FacilityCoordinator`, `ReservationResult` | I3, I6 |

**State afterwards:** unchanged. RES-1 is still the only stored reservation, with every field as before.

The same request for LAB-204 would pass step 5, because `conflictsWith` compares the room first (AQ-04). The same request from 12:00 to 14:00 would pass too, because 12:00 is not before RES-1's end at 12:00 (AQ-03).

```mermaid
sequenceDiagram
    actor Coordinator as Campus coordinator
    participant FC as FacilityCoordinator
    participant P as ReservationPeriod
    participant R1 as RES-1 : Reservation
    participant RR as ReservationResult

    Coordinator->>FC: reserve("DEPT-CSE", "ACADEMIC_DEPARTMENT", "SR-101", 11:00, 13:00)
    FC->>P: new ReservationPeriod(11:00, 13:00)
    P-->>FC: valid period
    FC->>R1: conflictsWith("SR-101", [11:00, 13:00))
    R1->>R1: period.overlaps([11:00, 13:00))
    R1-->>FC: true
    FC->>RR: rejected(ROOM_UNAVAILABLE)
    RR-->>FC: result
    FC-->>Coordinator: rejected, ROOM_UNAVAILABLE
    Note over FC: nothing added, RES-1 unchanged
```

## What this evidence does not show

- No code was run. The class diagram and the design listing describe intended behaviour; the walkthrough is a hand trace, not a test run.
- The two Mermaid diagrams were rendered with `@mermaid-js/mermaid-cli` to confirm they parse. That shows the notation is valid, not that the design is right.
- F6, F7 and F8 are still present in this model by choice. Quotas and the past-date rule are traced here, but their final home is Milestone 2.
- Thread safety is not addressed: the model assumes one coordinator and one call at a time (scope table, "Concurrency").
