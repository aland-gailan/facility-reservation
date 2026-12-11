# Milestone 3, Deliverable 3.2: Strategy and State lifecycle models

Domain B: University Room and Facility Reservation System. Sprint 2. Textbook alignment: Chapter 9. Design only.

## Where each brief requirement is answered

| Brief requirement (Deliverable 3.2) | Where it is answered |
|---|---|
| Why tier rules are a Strategy and the lifecycle is a State | [Strategy versus State](#strategy-versus-state) |
| At least 4 states; every state against every operation; no public `setStatus`; rejections leave state unchanged; terminal states reject | [State transition table](#state-transition-table) |
| State class diagram and state diagram | [State class diagram](#state-class-diagram), [State diagram](#state-diagram) |
| AAA specifications for permitted transitions and illegal jumps | [Transition test specifications](#transition-test-specifications) |
| Observer or Command note with the partial-failure or stale-command risk | [Observer and Command note](#observer-and-command-note) |

## Strategy versus State

| Question | `BookingPolicy` (Strategy) | Reservation lifecycle (State) |
|---|---|---|
| What varies? | The **rule**: quota and duration cap differ by organiser category | The **allowed operations**: what `checkIn` or `cancel` may do depends on where the reservation is in its life |
| What chooses the variant? | The organiser's category, known before the decision, from the directory | The reservation's own history: each operation moves it to the next state |
| Does the choice change over time for one object? | No: a club is always a club | Yes: the same reservation is Requested, then Confirmed, then Checked in |
| Who holds the variant? | The coordinator, from the policy map, for one call | The reservation itself, as its current state object |
| Pure? | Yes: answers a question, changes nothing (Milestone 2 contract) | No: a permitted operation changes the reservation's state |

So the category rules are a Strategy (pick an algorithm per call), and the lifecycle is a State (behaviour that belongs to the stage the object is in), textbook sections 9.1 to 9.3 and 9.7.

## Lifecycle rules

- States: **REQUESTED**, **CONFIRMED**, **CHECKED_IN**, **COMPLETED**, **CANCELLED**. COMPLETED and CANCELLED are terminal.
- `FacilityCoordinator.reserve` creates a reservation in REQUESTED and confirms it in the same call when every rule passes, so the Milestone 2 behaviour (confirmed on success) holds.
- **Active** means REQUESTED, CONFIRMED or CHECKED_IN. Only active reservations conflict and count toward quotas, so cancelling releases the room and the quota (US-05).
- `Reservation` stays an entity with immutable identity, organiser, room and period. Only its state changes, and only through `confirm()`, `checkIn()`, `complete()` and `cancel()`. **There is no public `setStatus`**: the state field is private and is replaced only by the state objects, through a package-private method inside `domain`.

## State transition table

Every state against every operation. "Rejected" means `TransitionResult.rejected(ILLEGAL_TRANSITION)`, no exception, and **the state is unchanged**.

| Current state | `confirm()` | `checkIn()` | `complete()` | `cancel()` |
|---|---|---|---|---|
| REQUESTED | **CONFIRMED** | Rejected (not confirmed yet) | Rejected | **CANCELLED** |
| CONFIRMED | Rejected (already confirmed) | **CHECKED_IN** | Rejected (never checked in) | **CANCELLED** |
| CHECKED_IN | Rejected | Rejected (already checked in) | **COMPLETED** | Rejected (room is in use; complete instead) |
| COMPLETED (terminal) | Rejected | Rejected | Rejected | Rejected |
| CANCELLED (terminal) | Rejected | Rejected | Rejected | Rejected |

5 permitted transitions, 15 rejections. Checks: no public `setStatus` exists; every rejected cell leaves the state as it was; both terminal rows reject all four operations.

## State class diagram

```mermaid
classDiagram
    direction TB
    class Reservation {
        -String id
        -ReservationState state
        +confirm() TransitionResult
        +checkIn() TransitionResult
        +complete() TransitionResult
        +cancel() TransitionResult
        +status() LifecycleStatus
        +isActive() boolean
        ~moveTo(ReservationState next)
    }
    class ReservationState {
        <<interface>>
        +confirm(Reservation r) TransitionResult
        +checkIn(Reservation r) TransitionResult
        +complete(Reservation r) TransitionResult
        +cancel(Reservation r) TransitionResult
        +status() LifecycleStatus
    }
    class RequestedState
    class ConfirmedState
    class CheckedInState
    class CompletedState
    class CancelledState
    class TransitionResult {
        +accepted(LifecycleStatus now)$ TransitionResult
        +rejected(LifecycleStatus unchanged, String operation)$ TransitionResult
    }
    class LifecycleStatus {
        <<enumeration>>
        REQUESTED
        CONFIRMED
        CHECKED_IN
        COMPLETED
        CANCELLED
    }
    Reservation "1" --> "1" ReservationState : current
    ReservationState <|.. RequestedState
    ReservationState <|.. ConfirmedState
    ReservationState <|.. CheckedInState
    ReservationState <|.. CompletedState
    ReservationState <|.. CancelledState
    ReservationState ..> TransitionResult
    ReservationState ..> LifecycleStatus
```

`~moveTo` is package-private (UML `~`): only the state classes in `domain` can call it. Each state class is stateless and shared (one instance each). `Reservation.confirm()` simply returns `state.confirm(this)`.

## State diagram

```mermaid
stateDiagram-v2
    [*] --> REQUESTED : reserve creates
    REQUESTED --> CONFIRMED : confirm
    REQUESTED --> CANCELLED : cancel
    CONFIRMED --> CHECKED_IN : checkIn
    CONFIRMED --> CANCELLED : cancel
    CHECKED_IN --> COMPLETED : complete
    COMPLETED --> [*]
    CANCELLED --> [*]
```

Any operation not drawn is rejected and leaves the state unchanged.

## Transition test specifications

Arrange for all: one reservation RES-1 (SR-101, 2027-02-15 10:00 to 12:00, `CLUB-ROBOTICS`) brought into the starting state by permitted operations only. Assert for every rejection: `rejected(ILLEGAL_TRANSITION)`, `status()` unchanged, no exception.

| ID | Arrange (state) | Act | Assert | State afterwards |
|---|---|---|---|---|
| T-19 | REQUESTED | `confirm()` | accepted | CONFIRMED |
| T-20 | REQUESTED | `cancel()` | accepted; `isActive()` false; SR-101 10:00 to 12:00 is `AVAILABLE` again | CANCELLED |
| T-21 | CONFIRMED | `checkIn()` | accepted | CHECKED_IN |
| T-22 | CONFIRMED | `cancel()` | accepted; club's active count drops by one | CANCELLED |
| T-23 | CHECKED_IN | `complete()` | accepted; `isActive()` false | COMPLETED |
| T-24 | REQUESTED | `checkIn()` | rejected | REQUESTED |
| T-25 | REQUESTED | `complete()` | rejected | REQUESTED |
| T-26 | CONFIRMED | `confirm()` | rejected | CONFIRMED |
| T-27 | CONFIRMED | `complete()` | rejected | CONFIRMED |
| T-28 | CHECKED_IN | `confirm()` | rejected | CHECKED_IN |
| T-29 | CHECKED_IN | `checkIn()` | rejected | CHECKED_IN |
| T-30 | CHECKED_IN | `cancel()` | rejected | CHECKED_IN |
| T-31 to T-34 | COMPLETED | each of `confirm`, `checkIn`, `complete`, `cancel` | rejected (4 cases) | COMPLETED |
| T-35 to T-38 | CANCELLED | each of `confirm`, `checkIn`, `complete`, `cancel` | rejected (4 cases); room stays available | CANCELLED |

T-19 to T-23 cover every permitted transition; T-24 to T-38 cover all 15 illegal ones.

## Observer and Command note

**Observer.** After a reservation is stored, several parties may want to know: the organiser (email), the audit log, a future room-display screen. An Observer would publish `ReservationConfirmed` to a list of listeners. **Partial-failure risk:** if the first listener sends the email and the second throws, the booking is stored and some recipients were told while others were not; the caller cannot tell which. We **do not adopt** it now: there is one recipient, and the Decorator in 3.1 adds the audit line without a list. If a second recipient is requested, each listener's failure must be caught and reported separately, and none may undo the stored reservation.

**Command.** A coordinator could queue "cancel RES-1 at 18:00" as a `CancelReservationCommand`. **Stale-command risk:** by 18:00 the reservation may be CHECKED_IN or COMPLETED, so a command validated when queued would act on a state that no longer holds. If commands are added, validation must happen **at execution time**, through the same `cancel()` transition, which rejects from CHECKED_IN and terminal states (T-30, T-34, T-38).

## What this evidence does not show

- No state class exists in code; the table and tests specify the behaviour.
- Whether check-in should be limited to a time window around the start is a question for the requirement owner; it is not modelled.
