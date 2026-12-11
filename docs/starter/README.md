# Starter listings and fault catalogue

> Reconstructed by the team from the Milestone briefs, after the textbook's Chapter 2 and Chapter 11 examples. This is the starting product we diagnose and redesign; it is not our design.

## Why we wrote our own starter

The textbook supplies no starter code for Domain B, and Dr. Polla approved that we write our own. We built the two listings below from the faults the briefs name for Domain B:

- Milestone 1 brief, section 2, Domain B: "A monolithic FacilityCoordinator that exposes its internal mutable list of reservations directly, lacks date-interval invariant validation, and mixes room rules, conflict detection, and console printing in one class."
- Milestone 4 brief, Deliverable 4.1: a legacy report "which mixes direct system clock access, hardcoded fee rates for two actor categories, and string table formatting in one long method", with an unknown category falling to an `else` branch that charges an unapproved default rate.

We modelled the shape on the textbook's `ReservationCoordinator` (Chapter 2) and `OverdueReport` (Chapter 11). We added no fault that the briefs do not name, and we did not exaggerate the ones they do.

| File | Lines | Plays the role of |
|---|---|---|
| [FacilityCoordinator.java](FacilityCoordinator.java) | 89 | The monolith diagnosed in Milestones 1 and 2 |
| [LegacyOvertimePenaltyReport.java](LegacyOvertimePenaltyReport.java) | 70 | The untested legacy report characterised in Milestone 4 |

Both files compile with `javac --release 17`. Neither has been run, and no tests exist for them: this is a design-only submission.

## What the starter does today

This is the baseline capability that the Milestone 1 scope table starts from.

**`FacilityCoordinator`**

- One operation, `reserve(organiserId, organiserType, roomId, start, end)`, returns `true` or `false` and prints a message to the console.
- Checks, in this order: organiser and room present; room code starts with `SR-`, `LAB-` or `HALL-`; start not before the system clock; organiser quota and duration cap; room conflict.
- Quotas and caps: `STUDENT_CLUB` at most 2 reservations of at most 180 minutes; `ACADEMIC_DEPARTMENT` at most 5 reservations of at most 480 minutes. Any other type is rejected.
- Conflict: same room and `r.start < end && start < r.end`, so touching periods do not conflict.
- Every stored reservation counts as active. There is no cancellation, no completion and no availability query: the only way to learn whether a room is free is to try to reserve it.

**`LegacyOvertimePenaltyReport`**

- `build(rows)` returns a text table of rooms that were used past their booked end, with a penalty per row and a total.
- A row that is checked out uses its checkout time. A row still open uses the system clock.
- `CLUB`: 15 minutes grace, then 0.40 per minute. `DEPT`: 30 minutes grace, then 0.20 per minute. Any other category: 1.00 per minute from the first minute.
- A row over by at least one minute is listed and counted, even when its penalty is 0.00.

## Fault catalogue

Line numbers refer to the listings in this folder. Every later milestone names the fault IDs it addresses, and the [fault tracker](../../README.md#fault-tracker) in the root README shows their status.

| ID | File and lines | Fault | Why it matters |
|---|---|---|---|
| F1 | `FacilityCoordinator.java` 77-79 | `getReservations()` returns the internal `ArrayList` itself | Any caller can `add`, `remove` or `clear` reservations without passing any check. `final` on the field (line 13) does not stop this |
| F2 | `FacilityCoordinator.java` 82-89, 64-70 | `Reservation` has public mutable fields and no constructor | A reservation can be changed after it is stored, or built half-filled; nothing guards its own consistency |
| F3 | `FacilityCoordinator.java` 15, 72-74 | No confirmation value object: the outcome is a `boolean` plus console text | The caller cannot read the new reservation's ID or the rejection reason, and a test cannot check the outcome without capturing the console |
| F4 | `FacilityCoordinator.java` 35, 59 | No interval invariant: an `end` equal to or before `start` is accepted | A reversed period gives a negative duration, which passes both duration caps (41, 50) and is stored. A zero-length period is stored too |
| F5 | `FacilityCoordinator.java` 15-75 | One long method mixes the room rule (21), the past-date check (25), tier quotas and caps (36-57), conflict detection (58-63), record creation (64-71) and `System.out.println` messages (18 to 73) | Low cohesion: a change to wording, a limit or the conflict rule all edit the same method |
| F6 | `FacilityCoordinator.java` 15, 36, 45, 54 | Organiser type is a raw `String` | A typo such as `"STUDENT_CLUBS"` is only found at run time, and adding a category means editing the `if` chain |
| F7 | `FacilityCoordinator.java` 21, 37, 41, 46, 50 | Limits and room prefixes are magic numbers and strings inside `if` branches | The rule `2`, `180`, `5`, `480` has no name and no single home; message text repeats the numbers separately (38, 42, 47, 51) |
| F8 | `FacilityCoordinator.java` 25 | Calls `LocalDateTime.now()` directly | The past-date rule depends on when the code runs, so it cannot be specified with a fixed time |
| F9 | `LegacyOvertimePenaltyReport.java` 14, 39 | Reads the system clock in the header and again inside the loop for every open row | Output depends on when the report runs; rows in one report can be measured against different instants |
| F10 | `LegacyOvertimePenaltyReport.java` 27-37, 43-53 | Penalty rates (0.40, 0.20) and grace periods (15, 30) are hardcoded in nested `if` branches | A rate change needs a code change and a redeploy; the rule has no name |
| F11 | `LegacyOvertimePenaltyReport.java` 27-37 and 43-53 | The same rate branches are written twice, once for checked-out rows and once for open rows | A change made to one copy and not the other would silently charge two different rates |
| F12 | `LegacyOvertimePenaltyReport.java` 35-37, 51-53 | The `else` branch charges any other category 1.00 per minute with no grace | Becomes suspected defect **SD-01**: pinned by characterisation in Milestone 4 and logged for the requirement owner, not fixed during refactoring |
| F13 | `LegacyOvertimePenaltyReport.java` 14-15, 55, 59 | Table formatting is built in the same method as the calculation, with `String +=` and `String.format` | Presentation and policy change together; `String.format` uses the machine's default locale, so the decimal separator is a hidden dependency to confirm in Milestone 4 |
| F14 | `LegacyOvertimePenaltyReport.java` 16, 21, 29, 33, 36, 45, 49, 52 | `double` is used for money | Binary fractions cannot hold amounts such as 0.40 exactly; totals can drift by rounding |

## Behaviour read from the code

These are readings, not run results. Milestone 4 characterisation will confirm or correct the report rows.

| Input | Expected by reading | Fault involved |
|---|---|---|
| `reserve` with start 12:00, end 10:00 on a future day | Duration -120 minutes, passes the cap, stored | F4 |
| Two `reserve` calls for the same room, 10:00-12:00 then 12:00-14:00 | Both confirmed | none (half-open conflict check is correct) |
| `getReservations().clear()` | Every stored reservation disappears | F1 |
| `CLUB` row checked out 15 minutes late | Listed, penalty 0.00, counted | grace boundary |
| `CLUB` row checked out 16 minutes late | Listed, penalty 0.40 | grace boundary |
| `DEPT` row checked out 30 and 31 minutes late | 0.00 and 0.20 | grace boundary |
| Row with category `GUEST` or `club` checked out 10 minutes late | Listed, penalty 10.00 | F12, SD-01 |

## What this evidence does not show

- No code was run. The line counts and the compile check prove only that the listings are valid Java 17.
- The behaviour table above is read from the code. It is a hypothesis for the Milestone 4 characterisation cases, not a result.
- The starter is our reconstruction. It shows the faults the briefs name; it is not a copy of any real university system.
