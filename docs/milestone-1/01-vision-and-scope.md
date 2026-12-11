# Milestone 1, Deliverable 1.1: Vision, scope boundaries and decision notes

Domain B: University Room and Facility Reservation System. Sprint 0. Textbook alignment: Chapter 4, section 4.1.

## Where each brief requirement is answered

| Brief requirement (Deliverable 1.1) | Where it is answered |
|---|---|
| Bounded one-paragraph vision naming the target actor, the observable improvement and the controlled boundary | [Vision](#vision) |
| Scope boundary table: baseline starter capability, next vertical slice for Sprint 1, deliberately deferred | [Scope boundary](#scope-boundary) |
| Fixed technical constraints separated from temporary assumptions | [Constraints](#constraints) and [Assumptions](#assumptions) |
| Two decision notes, each with choice, rationale, current limitation and revisit trigger | [DN-1](#dn-1-in-memory-storage-behind-a-repository-interface) and [DN-2](#dn-2-half-open-local-date-time-periods) |

## Vision

Help a **campus coordinator** give organisers a clear, checkable answer about a room: whether a seminar room, lab or hall is free for a given period, and, when a booking is requested, either a confirmation with a reference or a rejection that names the rule that stopped it. The observable improvement is that **no reversed, zero-length or overlapping reservation can be created**, and that **asking about availability never changes any reservation**. The boundary is controlled: a small set of sample rooms and two organiser categories (Student Club and Academic Department), one coordinator holding its records in memory in one running process, and a design-only delivery in which this behaviour is specified by acceptance examples and test specifications, not implemented.

What the vision deliberately does not promise: authentication, a real room catalogue, persistence across restarts, safe use by several coordinators at once, or any user interface beyond low-fidelity wireframes.

## Scope boundary

"Baseline" is what the starter listing [`FacilityCoordinator.java`](../starter/FacilityCoordinator.java) does today (see the [starter README](../starter/README.md) for its faults). The **next vertical slice** is the availability enquiry: inspect whether one room is free for one period without creating or modifying any reservation. Its story card and acceptance examples AQ-01 to AQ-05 are in `03-backlog-and-acceptance.md`.

The columns are about **the slice**, not about time. Sprint 1 is also the sprint in which Milestone 2 is designed (the Milestone 2 brief is "Sprint 1"), so some deferred items are still Sprint 1 work: they are design work outside this user-visible slice, not work pushed to a later sprint. The deferred column labels each item with the milestone and sprint where it is planned.

| Area | Baseline starter capability | Selected next vertical slice (for Sprint 1) | Deliberately deferred capabilities (not in this slice) |
|---|---|---|---|
| Availability enquiry | None. The only way to learn whether a room is free is to try to reserve it, which stores a record on success | A read-only enquiry for one room and one period that answers Available, Unavailable or Invalid period, with state unchanged in every case | Listing free periods for a day; searching across rooms; suggesting alternatives |
| Time period | Two `LocalDateTime` fields with no invariant: equal or reversed start and end are accepted (F4) | A period value object that refuses equal or reversed start and end, using half-open `[start, end)` (DN-2) | Time zones, recurring bookings, changeover gaps between bookings |
| Conflict rule | Same room and `r.start < end && start < r.end`, correct for valid periods | Reused unchanged by the enquiry: adjacent periods do not conflict, a different room never conflicts | Conflicts across linked rooms (for example a hall split into two) |
| Reading stored reservations | `getReservations()` returns the internal mutable list (F1) | The enquiry reads reservations without exposing or changing the list; any list returned is a read-only copy | Reporting and search over reservations |
| Reservation request | `reserve(...)` returns `true` or `false` and prints a message (F3, F5) | Not part of this slice. The redesigned model in `02-initial-domain-model.md` shows its target shape | Confirmation result and policy split by organiser category (Milestone 2 design, Sprint 1) |
| Organiser categories | Raw strings `STUDENT_CLUB` and `ACADEMIC_DEPARTMENT` (F6) | Not used by the enquiry: availability does not depend on who asks | Category type and one policy per category (Milestone 2 design, Sprint 1); organiser directory (Milestone 3, Sprint 2); `EXTERNAL_GUEST` (CR-01, Milestone 4, Sprint 3) |
| Quotas and duration caps | Club 2 reservations of at most 180 minutes; department 5 of at most 480 minutes, as magic numbers (F7) | Not part of this slice | Named limits in policy classes (Milestone 2 design, Sprint 1) |
| Past requests | Compared with `LocalDateTime.now()` (F8) | The enquiry does not apply the past-date rule (see open question Q1) | Injected clock for the past-date rule (Milestone 2 design, Sprint 1) |
| Reservation lifecycle | Every stored reservation counts as active; no cancellation | Not part of this slice | Confirm, check-in, complete, cancel (Milestone 3, Sprint 2) |
| Rooms | Room code must start with `SR-`, `LAB-` or `HALL-`; no catalogue | The enquiry applies the same room-code rule | Room catalogue, capacity, equipment |
| Storage | One in-memory list inside the coordinator | In memory, behind a repository interface (DN-1) | Database or file persistence |
| User interface | Console messages only | Wireframe View C (read-only availability enquiry) in `04-wireframes-and-plan.md` | Any implemented user interface |
| Concurrency | One coordinator, calls one at a time | Same | Several coordinators or processes at once |

## Constraints

Fixed for the whole project. They are not ours to change, or we chose them once and do not revisit them.

| ID | Constraint | Consequence for the plan |
|---|---|---|
| C1 | **Design-only delivery.** Dr. Polla allows design instead of code. We deliver Markdown with Mermaid diagrams, a repository check script and CI, and no Java implementation | Tests are specified in tables, never reported as passing. Every document ends with what its evidence does not show |
| C2 | **Team of two.** The brief asks for teams of 3 to 4; we are Aland and Shko | Smaller capacity per sprint, so each slice stays thin. Each of us reviews every pull request the other opens, so no change goes unreviewed |
| C3 | **Compressed timeline.** Four sprints run as four working sessions over one to two days (Sprint 0 to Sprint 3) | Lead and cycle times are measured in hours. Retrospectives name this as a limitation |
| C4 | **Java 17 as the target language** of the design (the brief's optional implementation language) | Class diagrams and design listings use Java 17 types such as `LocalDateTime`. The starter listings compile with `javac --release 17` |
| C5 | **GitHub** for the repository, pull requests, Actions CI and the Projects board (Backlog, Ready, Building, Review, Done) | `main` changes only through a reviewed pull request with both CI checks green |
| C6 | **File paths, deliverable names and section numbers** as written in the four briefs | Documents live at the paths the briefs suggest, so a marker can find them |

## Assumptions

Temporary. Each one is our assumption, not a fact from the brief, and each has a trigger that would make us revisit it. "Needed from" says which milestone first depends on it.

| ID | Assumption | Needed from | Revisit if |
|---|---|---|---|
| A1 | Times are `LocalDateTime` in campus local time, and a period is half-open `[start, end)`: 10:00-12:00 and 12:00-14:00 do not overlap (DN-2) | M1 | Facilities ask for a changeover gap, or bookings arrive from another time zone |
| A2 | A conflict means the same room and overlapping periods. The same period in a different room is not a conflict | M1 | Rooms can be combined or split (for example one hall used as two rooms) |
| A3 | A Student Club may hold at most 2 active reservations, each at most 3 hours | M1 (baseline), M2 (policy) | The requirement owner gives different limits |
| A4 | An Academic Department may hold at most 5 active reservations, each at most 8 hours | M1 (baseline), M2 (policy) | The requirement owner gives different limits |
| A5 | A reservation request whose start is before "now" is rejected; "now" comes from an injected clock from Milestone 2 | M2 | Coordinators need to record bookings after the fact |
| A6 | Every stored reservation counts as active until the lifecycle exists | M1 | Milestone 3 adds cancel and complete, which change what "active" means |
| A7 | Room codes starting with `SR-`, `LAB-` or `HALL-` identify real rooms; there is no catalogue | M1 | Input is opened to rooms outside the sample set |
| A8 | Organiser identifiers and categories given by the coordinator are trusted; there is no authentication | M1 | Organisers book for themselves, or Milestone 3 adds the organiser directory |
| A9 | Durations are compared in whole minutes; a booking of 3 h 0 min 59 s counts as 180 minutes (see the [starter README](../starter/README.md#behaviour-read-from-the-code)) | M2 | The requirement owner expects caps to the second |
| A10 | Reservation lifecycle states are REQUESTED, CONFIRMED, CHECKED_IN, COMPLETED and CANCELLED; COMPLETED and CANCELLED are terminal; there is no public `setStatus` | M3 | The requirement owner adds a state such as NO_SHOW |
| A11 | A legacy Staff/Club Directory over HTTP returns raw category codes. An unknown organiser is an empty result; a corrupted code, a timeout or a 503 is a failure, never "not found" | M3 | The directory owner publishes a different contract |
| A12 | External Guest organisers (CR-01) may hold at most 1 active reservation of at most 1 day, only with an approved, non-expired clearance for that organiser, room and date. The flag `guest.booking.enabled` is off by default and is checked before the clearance file is read; a missing or corrupted file fails closed | M4 | The requirement owner changes CR-01 |

### Open questions

| ID | Question | Who decides | Decide by |
|---|---|---|---|
| Q1 | Should an availability enquiry about a period in the past be answered, or refused like a past reservation request? For Sprint 1 the enquiry answers it; the team agreed this in the PR #6 review, and the module leader has not yet confirmed it | Team, confirming with the module leader | Milestone 2 specification of the past-date rule |
| Q2 | Should a room code outside the three prefixes be refused (as today) or looked up somewhere? | Team | Before rooms outside the sample set are used |

## Decision notes

### DN-1: In-memory storage behind a repository interface

- **Choice.** Reservations are held in memory, behind a reservation repository interface owned by the domain. The first implementation is an in-memory list.
- **Rationale.** The immediate question is whether reservation decisions are right: conflicts, intervals, quotas. Storage technology does not change any of those answers. An interface keeps the coordinator from depending on how records are kept, and gives Milestone 2 a fake repository for test specifications.
- **Current limitation.** Every reservation is lost when the process ends, and only one coordinator in one process can see the records.
- **Revisit trigger.** When a demonstration must survive a restart, or when two coordinators must see the same reservations.

### DN-2: Half-open local date-time periods

- **Choice.** A period is two `LocalDateTime` values in campus local time, half-open `[start, end)`, with start strictly before end. Two periods overlap when each starts before the other ends.
- **Rationale.** Rooms are booked by the hour within a day, so dates alone (the textbook's `LocalDate`) are too coarse. Half-open periods let one booking end at 12:00 and the next start at 12:00 without a conflict, which is how timetables are read. Strict comparisons make the adjacency rule testable (AQ-03).
- **Current limitation.** No time zone and no daylight-saving handling; no changeover gap between bookings; durations are compared in whole minutes (A9).
- **Revisit trigger.** When facilities ask for a cleaning or setup gap between bookings, when bookings come from another campus or system with a different time zone, or when a period may cross midnight in a way the requirement owner treats differently.

## What this evidence does not show

- No code was run. The vision and the slice describe specified behaviour; the evidence that it holds will be the acceptance examples and test specifications, not a running program.
- The assumptions are ours. None has been confirmed by the module leader yet; Q1 and Q2 are open.
- The scope table describes the starter as read from its listing. It has not been run to confirm the baseline column.
