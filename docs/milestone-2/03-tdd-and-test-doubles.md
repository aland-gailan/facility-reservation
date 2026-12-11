# Milestone 2, Deliverable 2.3: Simulated TDD, AAA test suite and test doubles

Domain B: University Room and Facility Reservation System. Sprint 1. Textbook alignment: Chapter 7. Design only: every test below is a **specification**. None has been run, and none is claimed to pass.

## Where each brief requirement is answered

| Brief requirement (Deliverable 2.3) | Where it is answered |
|---|---|
| Two Red-Green-Refactor episodes | [Episode 1](#episode-1-adjacent-periods-are-available), [Episode 2](#episode-2-past-date-rejection-with-the-injected-clock) |
| At least 10 AAA test cases: happy paths, exact limits, off-by-one, past date via fixed clock, state unchanged on rejection | [AAA test specification](#aaa-test-specification) (18 cases) |
| Stub, fake, spy or mock, fault double | [Test doubles](#test-doubles) |

## Shared arrangement

Every test builds the coordinator through the same constructor as the [composition root](02-interfaces-and-dip.md#composition-root), with doubles:

```java
// Design listing, not compiled.
FixedTimeSource clock = new FixedTimeSource(LocalDateTime.of(2027, 2, 15, 8, 0));
InMemoryReservationRepository repository = new InMemoryReservationRepository();
RecordingNotificationSender sender = new RecordingNotificationSender();
FacilityCoordinator coordinator = new FacilityCoordinator(repository, clock, sender,
        Map.of(STUDENT_CLUB, new StudentClubPolicy(),
               ACADEMIC_DEPARTMENT, new AcademicDepartmentPolicy()));
```

"Now" is **Monday 15 February 2027, 08:00**. RES-1 means SR-101, 10:00 to 12:00 that day, organiser `CLUB-ROBOTICS` (as in the Milestone 1 acceptance examples). "Unchanged" means: same number of stored reservations, same IDs, every field equal, and `sender` recorded no call.

## Episode 1: adjacent periods are available

Story US-01, acceptance example AQ-03, test T-03.

| Step | What we write | Result |
|---|---|---|
| **Red** | T-03: RES-1 stored; `checkAvailability("SR-101", 12:00, 14:00)` must be `AVAILABLE`. The first sketch of `overlaps` copied a "touching counts" rule: `!start.isAfter(other.end) && !other.start.isAfter(end)` | Fails: 12:00 is not after 12:00, so the sketch reports a conflict and answers `UNAVAILABLE` |
| **Green** | Smallest change: strict comparisons, `start.isBefore(other.end) && other.start.isBefore(end)` (half-open, DN-2) | T-03 passes; T-02 (11:00 to 13:00, overlapping) still gives `UNAVAILABLE` |
| **Refactor** | The comparison lived in `checkAvailability`. Move it into `ReservationPeriod.overlaps` and make `Reservation.conflictsWith` compare the room first, then call `overlaps`. `reserve` now uses the same method | T-01 to T-04 and T-17 all depend on one method; no duplicated comparison is left |

## Episode 2: past-date rejection with the injected clock

Story US-04, enabling item EN-01, tests T-15 and T-16.

| Step | What we write | Result |
|---|---|---|
| **Red** | T-15: with "now" at 08:00, a request starting 07:59 must be `rejected(START_IN_PAST)` and change nothing. The coordinator still calls `LocalDateTime.now()` (F8) | Cannot even be arranged: the test cannot set "now". Run in 2027 or later it gives a different answer from a run today |
| **Green** | Add `TimeSource` as a constructor parameter; the rule becomes `if (start.isBefore(timeSource.now())) return rejected(START_IN_PAST)` | T-15 is arranged with `FixedTimeSource(08:00)` and gives `START_IN_PAST` on every run |
| **Refactor** | Remove the `LocalDateTime.now()` call and import from the coordinator; wire `SystemTimeSource` only in the composition root. Add T-16 to pin the boundary: start exactly at 08:00 is **accepted** (not before now) | The rule has one source of time; the boundary on both sides is pinned (07:59 rejected, 08:00 accepted) |

## AAA test specification

T-01 to T-06 cover the read-only enquiry (US-01, AQ-01 to AQ-05). T-07 to T-18 and T-39 cover reservation requests (US-02 to US-04). T-39 was added after Shko's review of #26 found that no test pinned the order "quota before duration"; it is numbered after the Milestone 3 tests T-19 to T-38 so that no identifier changes. Category limits: club 2 active and 180 minutes; department 5 active and 480 minutes ([policy contract](01-smells-and-solid-model.md#policy-contract)).

| ID | Kind | Arrange | Act | Assert | State afterwards |
|---|---|---|---|---|---|
| T-01 | Happy path (AQ-01) | No reservations | `checkAvailability("SR-101", 10:00, 12:00)` | `AVAILABLE` | Unchanged (empty) |
| T-02 | Rejection (AQ-02) | RES-1 | `checkAvailability("SR-101", 11:00, 13:00)` | `UNAVAILABLE` | Unchanged (RES-1 only) |
| T-03 | Boundary (AQ-03) | RES-1 | `checkAvailability("SR-101", 12:00, 14:00)` | `AVAILABLE` (end 12:00 is not after start 12:00) | Unchanged |
| T-04 | Other room (AQ-04) | RES-1 | `checkAvailability("LAB-204", 10:00, 12:00)` | `AVAILABLE` | Unchanged |
| T-05 | Invalid (AQ-05a) | RES-1 | `checkAvailability("SR-101", 14:00, 13:00)` | `INVALID_PERIOD`, no exception | Unchanged |
| T-06 | Invalid (AQ-05b) | RES-1 | `checkAvailability("SR-101", 14:00, 14:00)` | `INVALID_PERIOD`, no exception | Unchanged |
| T-07 | Happy path, spy | No reservations | `reserve("CLUB-ROBOTICS", STUDENT_CLUB, "SR-101", 10:00, 12:00)` | `confirmed`, ID `RES-1`, status `SENT`; `sender` recorded **exactly one** notice equal to `ReservationNotice("RES-1", "CLUB-ROBOTICS", "SR-101", [10:00, 12:00))` | One stored: RES-1 |
| T-08 | Quota, limit minus one | `CLUB-ROBOTICS` holds 1 reservation (HALL-1, 13:00 to 14:00) | Club requests SR-101 10:00 to 12:00 | `confirmed` | Two stored for the club |
| T-09 | Quota, at limit | Club holds 2 (HALL-1 13:00 to 14:00, LAB-204 15:00 to 16:00) | Club requests SR-101 10:00 to 12:00 | `rejected(QUOTA_REACHED)`; `sender` recorded **zero** calls | Unchanged: the same 2 reservations |
| T-10 | Duration, at limit | No reservations | Club requests SR-101 10:00 to 13:00 (180 min) | `confirmed` | One stored |
| T-11 | Duration, limit plus one | No reservations | Club requests SR-101 10:00 to 13:01 (181 min) | `rejected(DURATION_TOO_LONG)`; zero sends | Unchanged (empty) |
| T-12 | Quota, limit minus one (department) | `DEPT-CSE` holds 4, in rooms that do not conflict | Department requests SR-101 10:00 to 12:00 | `confirmed` | Five stored for the department |
| T-13 | Quota, at limit (department) | `DEPT-CSE` holds 5 | Department requests SR-101 10:00 to 12:00 | `rejected(QUOTA_REACHED)`; zero sends | Unchanged: the same 5 |
| T-14 | Duration, limit plus one (department) | No reservations | Department requests HALL-1 09:00 to 17:01 (481 min) | `rejected(DURATION_TOO_LONG)`; zero sends. (09:00 to 17:00, 480 min, is confirmed: same table row as T-10, department limit) | Unchanged |
| T-15 | Past date, fixed clock | Clock at 08:00, no reservations | Club requests SR-101 07:59 to 09:00 | `rejected(START_IN_PAST)`; zero sends | Unchanged (empty) |
| T-16 | Past date, boundary | Clock at 08:00 | Club requests SR-101 08:00 to 09:00 | `confirmed` (08:00 is not before 08:00) | One stored |
| T-17 | Conflict | RES-1 | `reserve("DEPT-CSE", ACADEMIC_DEPARTMENT, "SR-101", 11:00, 13:00)` | `rejected(ROOM_UNAVAILABLE)`; zero sends; no `Reservation` created (next ID is still `RES-2`) | Unchanged: RES-1 only, every field equal |
| T-18 | Partial failure, fault double | No reservations; sender is `FailingNotificationSender` | Club requests SR-101 10:00 to 12:00 | `confirmed`, status `FAILED`; no exception escapes; `send` was attempted **exactly once** | One stored: RES-1 (kept despite the failure) |
| T-39 | Order of checks, both limits broken | Clock at 08:00; `CLUB-ROBOTICS` holds 2 (HALL-1 13:00 to 14:00, LAB-204 15:00 to 16:00) | Club requests SR-101 08:00 to 12:00 (240 min, over 180) | `rejected(QUOTA_REACHED)`, **not** `DURATION_TOO_LONG` (quota is checked first); zero sends | Unchanged (2 stored) |

Off-by-one coverage: club quota 1 / 2 (T-08, T-09); club duration 180 / 181 (T-10, T-11); department quota 4 / 5 (T-12, T-13); department duration 480 / 481 (T-14); clock 07:59 / 08:00 (T-15, T-16); adjacency 12:00 (T-03). Every rejection test (T-02, T-05, T-06, T-09, T-11, T-13 to T-15, T-17) asserts the full state is unchanged.

## Test doubles

| Double | Kind | Replaces | Used in | What it does and why this kind |
|---|---|---|---|---|
| `FixedTimeSource` | **Stub** | `TimeSource` | All, especially T-15, T-16 | Returns the same `LocalDateTime` every call. A stub only supplies input; we never assert on how it was called |
| `InMemoryReservationRepository` | **Fake** | `ReservationRepository` | All | A real, working implementation with a shortcut (a list, no persistence). It is the same class production uses for Sprint 1 (DN-1), so its behaviour is not invented for the test |
| `RecordingNotificationSender` | **Spy** | `NotificationSender` | T-07, T-09, T-11, T-13 to T-15, T-17 | Records every notice it receives; the test asserts afterwards on the list (exactly one equal notice, or none). A spy, not a mock: it has no expectations programmed in advance and does not fail by itself; the assertion is in the test, so the test reads Arrange, Act, Assert |
| `FailingNotificationSender` | **Fault double** | `NotificationSender` | T-18 | Throws the declared `NotificationException` on `send` and counts attempts. Shows the failure policy: stored, one attempt, `FAILED` returned |

No double is used for `BookingPolicy`: the real `StudentClubPolicy` and `AcademicDepartmentPolicy` are pure and cheap, so faking them would only hide their limits from T-08 to T-14.

## What this evidence does not show

- No test was written in Java or run. "Passes" and "fails" in the episodes describe the intended observation, not a recorded run.
- The Red steps are specifications of what would fail; there is no failing run to link.
- The doubles are named and specified; their code does not exist.
