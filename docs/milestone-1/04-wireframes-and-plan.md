# Milestone 1, Deliverable 1.4: Wireframes and capacity-aware Sprint 1 plan

Domain B: University Room and Facility Reservation System. Sprint 0. Textbook alignment: Chapter 4 (sections 4.2 and 4.4), Appendix C.6.

## Where each brief requirement is answered

| Brief requirement (Deliverable 1.4) | Where it is answered |
|---|---|
| View A: submit a booking request | [View A](#view-a-submit-a-reservation-request) |
| View B: request confirmation or rejection outcome | [View B](#view-b-request-outcome) |
| View C: read-only availability enquiry | [View C](#view-c-check-availability-read-only) |
| Each team member's realistic available person-hours for Sprint 1 | [Capacity](#capacity) |
| Coordination and administration reserve of about 15 to 20%, net planning budget | [Capacity](#capacity) |
| Slice broken into tasks (contract and examples refinement, OO modelling, AAA test specification, peer PR review and walkthrough rehearsal) in person-hours, with an explicit unallocated buffer | [Forecast work](#forecast-work) |

## Wireframes

These are **proposed interface sketches** in greyscale ASCII. No screen exists, and the delivery is design only (constraint C1). Button labels are written as they would appear, in square brackets. Each view uses the data of the [acceptance examples](03-backlog-and-acceptance.md#acceptance-examples): RES-1 holds SR-101 on 2027-02-15 from 10:00 to 12:00. The answers and reasons shown are the values of `AvailabilityAnswer` and `RejectionReason` in the [domain model](02-initial-domain-model.md#class-diagram).

### View A: Submit a reservation request

```text
+------------------------------------------------------------------+
|  Room reservation                                                |
+------------------------------------------------------------------+
|  Organiser ID        [ DEPT-CSE                         ]        |
|  Organiser category  [ Academic Department          v ]          |
|                        ( Student Club | Academic Department )    |
|  Room                [ SR-101                           ]        |
|                        Codes start with SR-, LAB- or HALL-       |
|  Date                [ 2027-02-15 ]                              |
|  Start time          [ 11:00 ]     End time  [ 13:00 ]           |
|                                                                  |
|  The end time is not included: 11:00 to 13:00 leaves 13:00 free  |
|  for the next booking.                                           |
|                                                                  |
|  [ Check availability ]   [ Request reservation ]   [ Clear ]    |
+------------------------------------------------------------------+
```

Error states, drawn on the same form. They are checked before anything is sent, and none of them creates a reservation.

```text
|  Organiser ID        [                                  ]        |
|  ! Enter the organiser ID.                                       |
|                                                                  |
|  Room                [ ROOM-9                           ]        |
|  ! Unknown room. Room codes start with SR-, LAB- or HALL-.       |
|                                                                  |
|  Start time          [ 14:00 ]     End time  [ 13:00 ]           |
|  ! The end time must be after the start time.                    |
```

| Element | Behaviour | Linked to |
|---|---|---|
| Organiser category | A fixed list, so a typo such as "STUDENT_CLUBS" cannot be entered | F6 (fixed in Milestone 2) |
| Start and end time | The note under the fields says the end is not included | DN-2, AQ-03 |
| [ Check availability ] | Opens View C with the room and times filled in. Creates nothing | US-01 |
| [ Request reservation ] | Sends the request and opens View B | US-02 |
| [ Clear ] | Empties the form. Creates nothing | |
| Error "end must be after start" | Same rule as `ReservationPeriod` (I1); also shown in View C as an invalid period | AQ-05, `INVALID_PERIOD` |

### View B: Request outcome

Confirmed:

```text
+------------------------------------------------------------------+
|  Reservation confirmed                                           |
+------------------------------------------------------------------+
|  Reference     RES-2                                             |
|  Organiser     DEPT-CSE (Academic Department)                    |
|  Room          LAB-204                                           |
|  Period        2027-02-15, 11:00 to 13:00 (13:00 not included)   |
|                                                                  |
|  [ New request ]                              [ Back to rooms ]  |
+------------------------------------------------------------------+
```

Rejected (the conflicting request from the [domain model walkthrough](02-initial-domain-model.md#conflicting-request)):

```text
+------------------------------------------------------------------+
|  Reservation not made                                            |
+------------------------------------------------------------------+
|  Reason        SR-101 is already booked for part of this period. |
|  Your request  SR-101, 2027-02-15, 11:00 to 13:00                |
|                                                                  |
|  No reservation was created. Nothing else was changed.           |
|                                                                  |
|  [ Change request ]   [ Check another room ]   [ Back to rooms ] |
+------------------------------------------------------------------+
```

The **Reason** line is the only part that changes between rejections. One line per `RejectionReason`:

| `RejectionReason` | Reason line shown | Button that helps most |
|---|---|---|
| `MISSING_DETAILS` | Organiser, category and room are all required. | [ Change request ] |
| `UNKNOWN_ROOM` | ROOM-9 is not a known room. Codes start with SR-, LAB- or HALL-. | [ Change request ] |
| `INVALID_PERIOD` | The end time must be after the start time. | [ Change request ] |
| `START_IN_PAST` | This period has already started. Choose a later time. | [ Change request ] |
| `UNKNOWN_CATEGORY` | Organiser category is not recognised. | [ Change request ] |
| `QUOTA_REACHED` | CLUB-ROBOTICS already holds 2 reservations, the limit for a Student Club. | [ Back to rooms ] |
| `DURATION_TOO_LONG` | A Student Club may book at most 3 hours at a time. | [ Change request ] |
| `ROOM_UNAVAILABLE` | SR-101 is already booked for part of this period. | [ Check another room ] |

Every rejected outcome shows the same sentence, "No reservation was created. Nothing else was changed.", because that is the state afterwards in every rejection (invariants I3 and I6).

### View C: Check availability (read-only)

```text
+------------------------------------------------------------------+
|  Check room availability                                         |
+------------------------------------------------------------------+
|  Room        [ SR-101     ]                                      |
|  Date        [ 2027-02-15 ]                                      |
|  Start time  [ 12:00 ]     End time  [ 14:00 ]                   |
|                                                                  |
|  [ Check availability ]                                          |
+------------------------------------------------------------------+
|  Result:  AVAILABLE                                              |
|  SR-101 is free from 12:00 to 14:00 on 2027-02-15.               |
|                                                                  |
|  Checking does not reserve the room, and does not mean a request |
|  will be accepted: organiser limits are checked on request.      |
|                                                                  |
|  [ Request this period ]               [ Check another period ]  |
+------------------------------------------------------------------+
```

The result area for each answer. In every case **nothing is created or changed** (invariant I5).

| Enquiry (SR-101 unless shown) | Result area shows | Acceptance example |
|---|---|---|
| 10:00 to 12:00, no reservations stored | `AVAILABLE`: SR-101 is free from 10:00 to 12:00 | AQ-01 |
| 11:00 to 13:00, RES-1 stored | `UNAVAILABLE`: SR-101 is booked for part of this period. [ Request this period ] is greyed out | AQ-02 |
| 12:00 to 14:00, RES-1 stored | `AVAILABLE`: SR-101 is free from 12:00 to 14:00 | AQ-03 |
| LAB-204, 10:00 to 12:00, RES-1 stored | `AVAILABLE`: LAB-204 is free from 10:00 to 12:00 | AQ-04 |
| 14:00 to 13:00, or 14:00 to 14:00 | `INVALID PERIOD`: the end time must be after the start time. [ Request this period ] is greyed out | AQ-05 |
| ROOM-9, any period | `UNKNOWN ROOM`: room codes start with SR-, LAB- or HALL- | Story card rule (A7) |

Whether `UNAVAILABLE` should also show the booked period (10:00 to 12:00) is still open (story card, "Dependencies and questions"). The sketch does not show it.

## Walking the examples through the views

1. View C, SR-101, 12:00 to 14:00 with RES-1 stored: `AVAILABLE`. The schedule still holds only RES-1 (AQ-03).
2. [ Request this period ] opens View A filled in. The organiser adds `DEPT-CSE`, Academic Department, and presses [ Request reservation ]. View B shows a confirmation with a new reference.
3. Back in View A, the same organiser asks for SR-101, 11:00 to 13:00. View B shows `ROOM_UNAVAILABLE` and "No reservation was created". The schedule is unchanged.

Step 1 matters because a sketch that said "available" after quietly holding the room would not deliver US-01. Seeing that a room is free is also not permission to book it: organiser limits are checked only on request, which is why View C says so.

## Iteration plan: Aland and Shko, Sprint 1

Appendix C.6. Sprint 1 is the Milestone 2 working session (constraint C3); it took place on 2026-12-11 from 21:47 to 23:01 UTC (2026-12-12 in Erbil), measured from GitHub (Sprint 1 review in Milestone 2).

### Iteration goal

Let a campus coordinator check whether one room is free for one period without changing any reservation, specified by AQ-01 to AQ-05 and test specifications T-01 to T-06.

### Capacity

| Person | Hours available |
|---|---:|
| Aland | 8.0 |
| Shko | 8.0 |
| **Total** | **16.0** |

Reserved for coordination, integration and administration: 3.2 hours (20% of 16.0; 1.6 each). This covers board moves, merging, fixing conflicts between pull requests, and keeping the time log.

Planning budget: 12.8 hours (16.0 minus 3.2; 6.4 each).

The hours available are the team's own figures, given on 2026-12-11 (first 5.0 each, raised to 8.0 each the same day). They are not measured. The assistant proposed the top of the 15 to 20% range because two people coordinating a whole milestone in one session means many merges and conflicts between pull requests.

### Forecast work

The first four rows are the slice tasks the brief names, for US-01. The rows after the slice subtotal are the rest of Milestone 2, which happens in the same sprint but outside this slice (see the [scope table](01-vision-and-scope.md#scope-boundary)). They are broken down by Milestone 2 deliverable (2.1 to 2.4), following the PR #14 review, which found a single 5.0-hour line optimistic. Each row counts both the author's and the reviewer's time. A row for Milestone 2 walkthrough notes (0.5 hours) was later removed by team decision: the brief does not ask for them.

| Work | Aland | Shko | Person-hours |
|---|---:|---:|---:|
| Contract and examples refinement: query contract (preconditions, postconditions), settle whether `UNAVAILABLE` names the booked period, recheck AQ-01 to AQ-05 | 0.5 | 0.5 | 1.0 |
| OO modelling: `checkAvailability` in the Milestone 2 before and after diagrams and the responsibility table | 1.0 | 0.0 | 1.0 |
| AAA test specification: T-01 to T-06 (Arrange, Act, Assert, State afterwards) with the in-memory fake | 1.0 | 0.5 | 1.5 |
| Peer PR review and walkthrough rehearsal: review every slice pull request, rehearse the US-01 part of the walkthrough | 0.5 | 1.0 | 1.5 |
| **Slice subtotal (US-01)** | **3.0** | **2.0** | **5.0** |
| 2.1 Change pressures and smells: at least four of each, by fault ID (Shko writes, Aland reviews) | 0.0 | 0.5 | 0.5 |
| 2.1 Before and after class diagrams, responsibility table, `BookingPolicy` split, where we stopped abstracting | 0.5 | 0.5 | 1.0 |
| 2.1 Policy contract (preconditions, postconditions, invariants) and one LSP violation | 0.25 | 0.25 | 0.5 |
| 2.2 Narrow client-owned interfaces (notification, clock, storage) against a fat interface | 0.25 | 0.25 | 0.5 |
| 2.2 Notification failure policy, composition root listing and wiring diagram | 0.5 | 0.25 | 0.75 |
| 2.3 Two Red-Green-Refactor episodes (adjacent availability; past date with the injected clock) | 0.5 | 0.25 | 0.75 |
| 2.3 Remaining AAA specifications from T-07 (exact limits, off-by-one, past date, state unchanged) and the test doubles table | 0.75 | 0.5 | 1.25 |
| 2.4 Sprint 1 review: board, actual against forecast, Sprint 2 forecast, PR review records, retrospective (C.12) | 0.25 | 0.5 | 0.75 |
| **Rest of Milestone 2 subtotal** | **3.0** | **3.0** | **6.0** |
| **Selected work** | **6.0** | **5.0** | **11.0** |

Selected work: 11.0. Unallocated: 1.8 (12.8 minus 11.0).

Per person: Aland 6.4 minus 6.0 leaves 0.4; Shko 6.4 minus 5.0 leaves 1.4. Shko holds more of the buffer, so that review never waits for spare time, and writes the smell analysis himself so that the work is not all drafted on one side.

The unallocated 1.8 hours are a buffer for uncertainty, not room for another feature. These person-hours are estimated on their own; they are not converted from the story points in `03`.

### Calendar and skill constraints

- Sprint 1 is one working session of a few hours (constraint C3). Both people are available in the same session, so review happens inside it, not the next day.
- Aland drives the assistant and writes first drafts; Shko reviews every pull request. Both must be able to explain every design choice, so Shko's review time is also learning time.
- Rule: a pull request opened in the session is reviewed in the same session. No pull request is merged without an approval and green CI (protection on `main`).

### When to replan

- If any slice task takes more than 1.5 times its forecast, or the buffer is used up before the slice is reviewed, both of us stop and decide together what complete, useful outcome still fits.
- **The main risk is the 6.0 hours for the rest of Milestone 2**, broken down by deliverable above. It assumes the assistant drafts and we review, as in Sprint 0 (see `docs/time-log.md`). The buffer is only 1.8 hours, so we check after every Milestone 2 card: if the rows done so far have used more than their forecast plus half the buffer, we stop and decide which Milestone 2 card to cut back, and we tell the module leader what is incomplete rather than hiding it.
- If a review requests changes twice on the same pull request, that card's estimate is reviewed before the next card starts.
- Decided by: Aland and Shko together.

## What this evidence does not show

- No screen exists. The wireframes are sketches of intended behaviour; nothing here shows that an interface was built or tested with a user.
- The hours available are the team's own figures. The forecast is a plan, not a measurement; actual hours will be compared with it in Milestone 2 using `docs/time-log.md`.
- The 6.0 hours for the rest of Milestone 2 are an assumption based on Sprint 0's AI-assisted pace, which may not hold for harder documents.
