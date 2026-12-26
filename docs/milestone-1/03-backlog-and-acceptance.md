# Milestone 1, Deliverable 1.3: Product backlog, story card and acceptance examples

Domain B: University Room and Facility Reservation System. Sprint 0. Textbook alignment: Chapter 3 (sections 3.6 to 3.8), Appendix C.2 and C.3.

## Where each brief requirement is answered

| Brief requirement (Deliverable 1.3) | Where it is answered |
|---|---|
| 2 to 3 epics | [Epics](#epics) |
| Ordered backlog of 6 items, at least 4 user stories and 1 enabling item, with the reason for the order | [Ordered product backlog](#ordered-product-backlog) and [Why this order](#why-this-order) |
| INVEST check on the top stories | [INVEST check](#invest-check) |
| Story card (C.2) for the first thin vertical slice | [US-01 story card](#us-01-inspect-room-availability-without-creating-or-modifying-reservations) |
| Five acceptance examples AQ-01 to AQ-05 (C.3) with Given, When, Then, State afterwards | [Acceptance examples](#acceptance-examples) |

## Epics

| ID | Epic | What it covers |
|---|---|---|
| EP-1 | Room availability and reservation decisions | Asking whether a room is free, and requesting a reservation that is either confirmed or rejected with a reason. Holds the period and conflict rules |
| EP-2 | Organiser booking rules | The limits that depend on who the organiser is: active reservation quotas, duration caps, and the past-date rule |
| EP-3 | Reservation lifecycle | What happens to a reservation after it is confirmed: check-in, completion and cancellation, and what "active" means |

## Ordered product backlog

`US-` marks a user story and `EN-` an enabling item, as in the textbook (section 3.6). The order is a decision, not a ranking of equal priorities. Estimates are relative story points (1, 2, 3, 5, 8). They were proposed with the draft backlog; the team kept them unchanged on 2026-12-11 (Aland in chat; Shko in his [approving review of PR #8](https://github.com/aland-gailan/facility-reservation/pull/8#pullrequestreview-6305714229), 20:09 UTC, before [PR #8](https://github.com/aland-gailan/facility-reservation/pull/8) was merged at 20:10 UTC).

| Order | ID | Epic | Item | Relationship to the starter | Points | Planned milestone |
|---:|---|---|---|---|---:|---|
| 1 | US-01 | EP-1 | As a campus coordinator, I want to see whether one room is free for one period, so that I can answer an organiser without creating or changing any reservation | No query exists; the only way to find out is `reserve`, which stores a record | 3 | M1 (specified), M2 (tests) |
| 2 | US-02 | EP-1 | As a campus coordinator, I want a reservation request to return either a confirmation with a reference or a rejection that names the rule, so that I can tell the organiser exactly what happened | `reserve` returns `true` or `false` and prints text (F3); accepts reversed periods (F4) | 3 | M2 |
| 3 | EN-01 | EP-2 | Introduce an injectable clock and a reservation repository interface with an in-memory implementation, so that time-dependent rules and stored state can be specified with fixed values | The starter calls `LocalDateTime.now()` (F8) and owns a raw list (F1) | 2 | M2 |
| 4 | US-03 | EP-2 | As a campus coordinator, I want each organiser category's quota and duration cap applied automatically, so that a club cannot hold more than 2 reservations of 3 hours and a department more than 5 of 8 hours | Limits are magic numbers in one long method (F5, F6, F7) | 5 | M2 |
| 5 | US-04 | EP-2 | As a campus coordinator, I want a request that starts in the past to be rejected, so that the schedule only holds bookings that can still happen | Past check uses the system clock directly (F8) | 2 | M2 |
| 6 | US-05 | EP-3 | As a campus coordinator, I want to cancel a reservation, so that the room becomes free and the organiser's quota is released | No cancellation; every stored reservation counts as active | 5 | M3 |

Already in place and not counted again: the repository check gate and CI (merged in PR #2, Sprint 0).

### Why this order

1. **US-01 first.** It is the thinnest slice that a coordinator can use: one room, one period, one answer. It is read-only, so it cannot damage existing reservations. It forces the two rules every later story reuses: a period whose end is after its start (F4) and the half-open conflict rule. It also answers the most frequent question a coordinator gets.
2. **US-02 second.** Once a period is valid and conflicts are clear, the request itself must report its outcome as a value (F3). Every later rule (quotas, caps, past dates) is specified by checking that value, so this comes before the rules.
3. **EN-01 third.** It has no value to a coordinator on its own, but US-04 cannot be specified without a fixed clock, and Milestone 2's test doubles need the repository interface (DN-1). It goes just before the stories that need it, not earlier.
4. **US-03 fourth.** The largest rule change: one policy per organiser category. It needs US-02's result value to report which limit was hit.
5. **US-04 fifth.** Small once EN-01 exists.
6. **US-05 last.** It depends on a lifecycle (Milestone 3) that changes what "active" means for US-03. Doing it earlier would mean redesigning the quota rule twice.

## INVEST check

Applied to the top two stories, as questions rather than a score (textbook section 3.6).

| Quality | US-01: inspect availability | US-02: request with a result |
|---|---|---|
| Independent | Yes. Needs only the stored reservations, which the starter already has. No other story must finish first | Mostly. Reuses US-01's period and conflict rule; written down as a dependency, not hidden |
| Negotiable | How the answer is shown (wireframe View C), and whether the conflicting period is named in the answer | The wording of rejection reasons, and the format of the reference (`RES-1` today) |
| Valuable | Coordinators answer "is it free?" without creating a record they then have to undo | Organisers learn the reference or the exact reason; no more reading console text |
| Estimable | Yes: one read-only operation, five examples, no outside system | Yes, once US-01's period type exists |
| Small | Yes: fits one sprint for two people, with review | Yes, if the rules themselves stay in US-03 and US-04 |
| Testable | Yes: AQ-01 to AQ-05, each with a concrete answer and "state unchanged" | Yes: confirmed result carries an ID; rejected result names the rule and nothing is stored |

US-03 is the item most at risk on **Small**: two categories, two limits each, and the boundary cases (limit minus one, limit, limit plus one) for both. If it does not fit, we split it by category.

## US-01: Inspect room availability without creating or modifying reservations

Story card, Appendix C.2.

### Actor and value

As a campus coordinator, I want to see whether one room is free for one period, so that I can answer an organiser's question without creating or changing any reservation.

### Scope

One room and one period per enquiry. The answer is Available, Unavailable, or Invalid period. No reservation is ever created, changed or removed by an enquiry. Outside this item: listing free periods for a day, searching several rooms, suggesting alternatives, and the organiser's quota (availability does not depend on who asks).

### Rules and assumptions

Confirmed by the team:

- A period is half-open `[start, end)` and its end must be after its start (DN-2 in `01-vision-and-scope.md`).
- Two reservations conflict only when they are for the same room and their periods overlap: each starts before the other ends.
- An enquiry about a past period is answered, not refused (Q1, agreed in the PR #6 review; not yet confirmed by the module leader).

Temporary assumptions (see A1, A2, A6 and A7 in `01-vision-and-scope.md`):

- Every stored reservation counts as active, so every stored reservation can block a room.
- Room codes start with `SR-`, `LAB-` or `HALL-`; an enquiry for any other code is refused as an unknown room, as `reserve` does today.

### Acceptance examples

[AQ-01](#aq-01-an-empty-schedule-reports-the-room-available) empty schedule: Available. [AQ-02](#aq-02-an-overlapping-reservation-makes-the-room-unavailable) overlapping period: Unavailable. [AQ-03](#aq-03-a-reservation-that-ends-exactly-at-the-requested-start-does-not-block-it) adjacent period: Available. [AQ-04](#aq-04-a-reservation-in-a-different-room-at-the-same-time-does-not-block-it) different room, same time: Available. [AQ-05](#aq-05-an-equal-or-reversed-start-and-end-is-reported-as-an-invalid-period) equal or reversed start and end: Invalid period. In every example the stored reservations are unchanged.

### Current support

None. The starter's only operation is `reserve`, which stores a record when it succeeds. `getReservations()` exposes the list itself (F1), so a caller could inspect it, but could also change it.

### Dependencies and questions

- **Decided:** an invalid period is reported as an answer value (Invalid period), not as an exception escaping to the caller. The period value object still refuses to be created; the coordinator turns that refusal into the answer before reading any reservation.
- **Open:** whether the Unavailable answer should name the conflicting period. Owner: team, at Sprint 1 planning. AQ-02 does not depend on it.

### Estimate

3 points, agreed by the team on 2026-12-11. Assumes no room catalogue lookup and no user interface beyond wireframe View C.

### Completion evidence

Not started. The evidence will be the AAA test specifications for AQ-01 to AQ-05 (Milestone 2), a teammate review of those specifications, and wireframe View C.

## Acceptance examples

Appendix C.3, one example per criterion. Shared starting data, used where an example says so:

| Reservation | Room | Organiser | Category | Period |
|---|---|---|---|---|
| RES-1 | SR-101 | CLUB-ROBOTICS | Student Club | 2027-02-15 10:00 to 12:00 (`[10:00, 12:00)`) |

All times are campus local time on Monday 15 February 2027. "The stored reservations" means the full list of reservations with every field.

### AQ-01: An empty schedule reports the room available

#### Given

No reservations are stored.

#### When

The coordinator asks whether SR-101 is free from 2027-02-15 10:00 to 12:00.

#### Then

The answer is **Available**.

#### State afterwards

Unchanged: no reservations are stored.

#### Evidence

To be specified as AAA test T-01 in Milestone 2. No run exists: design-only delivery.

### AQ-02: An overlapping reservation makes the room unavailable

#### Given

RES-1 is stored: SR-101, 10:00 to 12:00.

#### When

The coordinator asks whether SR-101 is free from 11:00 to 13:00.

#### Then

The answer is **Unavailable**. (11:00 is before RES-1's end at 12:00, and 10:00 is before the requested end at 13:00.)

#### State afterwards

Unchanged: RES-1 is the only stored reservation, with the same room, organiser, category, start and end.

#### Evidence

To be specified as AAA test T-02 in Milestone 2. No run exists.

### AQ-03: A reservation that ends exactly at the requested start does not block it

#### Given

RES-1 is stored: SR-101, 10:00 to 12:00.

#### When

The coordinator asks whether SR-101 is free from 12:00 to 14:00.

#### Then

The answer is **Available**. RES-1 excludes its end, 12:00, so the two periods touch but do not overlap.

#### State afterwards

Unchanged: RES-1 is the only stored reservation, with every field as before.

#### Evidence

To be specified as AAA test T-03 in Milestone 2. No run exists.

### AQ-04: A reservation in a different room at the same time does not block it

#### Given

RES-1 is stored: SR-101, 10:00 to 12:00.

#### When

The coordinator asks whether LAB-204 is free from 10:00 to 12:00.

#### Then

The answer is **Available**. Conflicts are checked only within the same room.

#### State afterwards

Unchanged: RES-1 is the only stored reservation, with every field as before. No reservation exists for LAB-204.

#### Evidence

To be specified as AAA test T-04 in Milestone 2. No run exists.

### AQ-05: An equal or reversed start and end is reported as an invalid period

#### Given

RES-1 is stored: SR-101, 10:00 to 12:00.

#### When

Two separate cases, each a single enquiry:

- **Case a (reversed):** the coordinator asks whether SR-101 is free from 14:00 to 13:00.
- **Case b (equal):** the coordinator asks whether SR-101 is free from 14:00 to 14:00.

The period 13:00 to 14:00 is chosen so that it does not touch RES-1: the answer cannot be explained by a conflict.

#### Then

In both cases the answer is **Invalid period**: the end must be after the start. It is not Available and not Unavailable. No exception reaches the caller.

#### State afterwards

Unchanged in both cases: RES-1 is the only stored reservation, with every field as before.

#### Evidence

To be specified as AAA tests T-05 (case a) and T-06 (case b) in Milestone 2. No run exists.

## What this evidence does not show

- No code was run. The acceptance examples say what must be observed; nothing here shows that any design meets them yet. That is the job of the Milestone 2 test specifications T-01 to T-06.
- The story points were proposed with the draft and kept by the team without a separate estimation session, so they are not evidence of an independent team estimate.
- The backlog order reflects our reading of value and dependency. No organiser or coordinator was asked.
