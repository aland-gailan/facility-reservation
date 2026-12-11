# Milestone 1 walkthrough notes

Domain B: University Room and Facility Reservation System. For the in-class walkthrough (Milestone 1 rubric criterion 5, 15%: "vision, slice, UML, and capacity plan"). These are our own preparation notes, not a brief deliverable.

## Where each rubric point is covered

| Rubric point | Part of the script | Document to have open |
|---|---|---|
| Vision | Part 1 and Part 2 | [01-vision-and-scope.md](01-vision-and-scope.md#vision) |
| Slice | Part 3 | [03-backlog-and-acceptance.md](03-backlog-and-acceptance.md#us-01-inspect-room-availability-without-creating-or-modifying-reservations), [04 View C](04-wireframes-and-plan.md#view-c-check-availability-read-only) |
| UML | Part 4 | [02-initial-domain-model.md](02-initial-domain-model.md#class-diagram) |
| Capacity plan | Part 5 | [04-wireframes-and-plan.md](04-wireframes-and-plan.md#capacity) |

## Five-minute script

Each part has one speaker. The other person drives the screen. Times are targets; if we run late, cut Part 6 to one sentence.

### Part 1 (0:00 to 0:40). Aland: who we are and what we started from

- We are Aland and Shko, Domain B, room and facility reservation. We are a team of two; the brief asks for 3 to 4, so we recorded that as constraint C2 and planned capacity for two people.
- Dr. Polla allowed a design-only delivery: Markdown, Mermaid diagrams and test specifications. No Java implementation, and we never claim a test passes.
- The textbook gives no starter for Domain B, so we wrote one, `FacilityCoordinator.java`, with the faults the brief names. We numbered them F1 to F8. Two examples: the getter returns the internal list (F1), and a reservation whose end is before its start is accepted (F4).

### Part 2 (0:40 to 1:30). Aland: vision and scope

- Show the vision paragraph. The actor is the **campus coordinator**. The improvement we can check: **no reversed, zero-length or overlapping reservation can be created, and asking about availability never changes anything**.
- The boundary: sample rooms, two organiser categories, one coordinator in memory, design only.
- Show the scope table: three columns, what the starter does, what the next slice adds, what we deliberately defer. Point at one row, "Time period": the starter accepts any two times (F4); the slice adds a period value object; time zones are deferred.
- Two decision notes: DN-1, in-memory storage behind a repository interface; DN-2, half-open periods `[start, end)`. Each has a revisit trigger.

### Part 3 (1:30 to 2:30). Shko: the slice and how we will know it works

- The first slice is US-01: **check whether one room is free for one period without creating or changing any reservation**. It is first because it is read-only, so it cannot damage data, and it forces the two rules every later story reuses: a valid period and the conflict rule.
- Backlog: six items, five stories and one enabling item, EN-01 (injected clock and repository interface). EN-01 is third, just before the stories that need it.
- Five acceptance examples, AQ-01 to AQ-05. Name the boundary one: **AQ-03**, SR-101 booked 10:00 to 12:00, asking for 12:00 to 14:00 is **available**, because the periods are half-open. Every example says the state afterwards: unchanged.
- Show View C: the read-only enquiry, with the greyed-out "Request this period" button when the answer is not Available.

### Part 4 (2:30 to 3:45). Aland: the UML and who keeps each rule true

- Show the class diagram. Four core classes: `FacilityCoordinator`, `Reservation`, `ReservationPeriod`, `ReservationResult`, plus two enumerations.
- Composition: the coordinator owns its reservations (1 to 0..*); each reservation owns exactly one period. Association: a result points at a reservation it does not own (0..1).
- `ReservationPeriod` keeps the period rule: its constructor refuses a start that is not before the end, so an invalid period never exists (I1, fixes F4).
- Show the sequence diagram for the conflicting request: SR-101 11:00 to 13:00 while RES-1 holds 10:00 to 12:00. The coordinator asks RES-1 `conflictsWith`; same room, so RES-1 asks its period `overlaps`; true; the result is `rejected(ROOM_UNAVAILABLE)`. **Nothing is created and nothing is added.**
- The list is private and `reservations()` returns a read-only copy (I4, fixes F1).

### Part 5 (3:45 to 4:40). Shko: capacity plan and how we worked

- Capacity: 8 hours each, 16 hours. Minus a 20% coordination reserve, 3.2 hours, leaves 12.8. Selected work 11.5 hours: the slice tasks the brief names (5.0) and the rest of Milestone 2 broken down by deliverable (6.5). Unallocated buffer **1.3 hours**.
- Say what the review changed: the plan first had one 5-hour line for the rest of Milestone 2. In my review of PR #14 I said that was optimistic, so it became nine rows totalling 6.5 hours.
- Workflow: one card, one branch, one pull request; the other person reviews; `main` is protected. WIP limit 2 across Building and Review. We broke it once early on and wrote that down.
- The gate: `scripts/check.sh` and the CI workflow check files, headings, links and diagrams. We made it fail on purpose with a missing heading (PR #18, red run) and restored it (green run).

### Part 6 (4:40 to 5:00). Shko: what this does not show

- No code was run, so nothing here proves the design works; the acceptance examples say what will be checked.
- Sprint 0 was one compressed session, and AI drafted much of the text. Every use is in the AI assistance record, and we can explain every choice.

## Diagrams to show

| # | Diagram | Where | What to point at |
|---:|---|---|---|
| 1 | Class diagram | [02, Class diagram](02-initial-domain-model.md#class-diagram) | The two compositions and their multiplicities; `ReservationPeriod`'s constructor; no setters |
| 2 | Sequence diagram, conflicting request | [02, Conflicting request](02-initial-domain-model.md#conflicting-request) | `conflictsWith` then `overlaps`; the note "nothing added, RES-1 unchanged" |
| 3 | View C wireframe | [04, View C](04-wireframes-and-plan.md#view-c-check-availability-read-only) | The answer area and the greyed-out button; the line saying checking does not reserve |

Keep the capacity table in [04, Forecast work](04-wireframes-and-plan.md#forecast-work) open in a second tab for Part 5.

## Questions we expect

Short answers. Both of us should be able to give each one.

**1. Why is `Reservation` to `ReservationPeriod` a composition, but `ReservationResult` to `Reservation` an association?**
The period is created for one reservation and never shared or replaced, so it lives and dies with it. A result only refers to a reservation that the coordinator owns; the reservation exists without the result. A rejected result refers to none, hence 0..1.

**2. Do 10:00 to 12:00 and 12:00 to 14:00 in the same room conflict?**
No. Periods are half-open `[start, end)` (DN-2): two periods overlap only when each starts before the other ends. 12:00 is not before 12:00, so they do not overlap. That is AQ-03. The same times in a different room never conflict either (AQ-04).

**3. What happens if someone asks about a period whose end is before its start?**
`checkAvailability` takes the raw start and end, tries to build a `ReservationPeriod`, and if the constructor refuses, answers `INVALID_PERIOD` instead of letting an exception reach the caller. Nothing is stored or changed (AQ-05). For a reservation request the result is `rejected(INVALID_PERIOD)`.

**4. Your buffer is only 1.3 hours. What happens if you run out?**
"When to replan" in 04: after every Milestone 2 card we compare the hours used with the forecast. If we have used more than the forecast plus half the buffer, we stop, decide which Milestone 2 card to cut back, and tell the module leader what is incomplete rather than hide it.

**5. How much of this did AI write, and how do we know you understand it?**
The assistant drafted most documents and some review texts. The AI assistance record lists each use, what we accepted or changed, and how we checked it; review texts it drafted are labelled in 05. The reviews found real problems that were fixed: the scope table (PR #6), the time log (PR #10), the estimate (PR #14). The walkthrough itself is our evidence that we can explain it without notes.

## Rehearsal record

| Rehearsal | Date and time | Length | Who | What to fix |
|---|---|---|---|---|
| 1 | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |
| 2 | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM | TO FILL BY TEAM |

## What this evidence does not show

- These notes are a plan for the walkthrough. They do not show that we rehearsed it or that it fits in five minutes; the rehearsal record above does, once filled in.
- The expected questions are our guess; the module leader may ask others.
- The notes were drafted by the AI assistant from our merged documents (AI assistance record). Knowing the answers without notes is something only we can show, live.
