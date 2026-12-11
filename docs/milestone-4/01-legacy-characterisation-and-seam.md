# Milestone 4, Deliverable 4.1: Legacy characterisation, seam and safe refactoring plan

Domain B: University Room and Facility Reservation System. Sprint 3. Textbook alignment: Chapter 11. Design only: the characterisation cases are **specifications** of what the legacy code outputs, worked out by reading it; none was run.

## Where each brief requirement is answered

| Brief requirement (Deliverable 4.1) | Where it is answered |
|---|---|
| Smells and hidden dependencies of the legacy report | [Smells and hidden dependencies](#smells-and-hidden-dependencies) |
| At least 6 characterisation cases with exact output, formatting and the grace boundary | [Characterisation test table](#characterisation-test-table) (12 cases) |
| Suspected defect SD-01, pinned and logged separately | [Suspected defect log](#suspected-defect-log) |
| The seam, public signature unchanged | [The seam](#the-seam) |
| Small-step refactoring sequence guarded by the suite | [Refactoring sequence](#refactoring-sequence) |

## Smells and hidden dependencies

The listing is [`docs/starter/LegacyOvertimePenaltyReport.java`](../starter/LegacyOvertimePenaltyReport.java) (faults F9 to F14 in the [starter catalogue](../starter/README.md)).

| Smell or hidden dependency | Lines | Fault | Effect on testing |
|---|---|---|---|
| **Hidden clock**: `LocalDate.now()` in the header, `LocalDateTime.now()` inside the loop for open rows | 14, 39 | F9 | Output changes with the date and time of the run; no test can pin it |
| **Magic numbers**: grace 15 and 30 minutes, rates 0.40 and 0.20 | 27-37, 43-53 | F10 | A rate change means finding four places |
| **Duplicated Code**: the rate branches are written twice | 27-37 and 43-53 | F11 | A fix in one copy can be forgotten in the other |
| **Fallback `else`** charging 1.00 per minute, no grace | 35-37, 51-53 | F12 | The suspected defect SD-01 |
| **Long Method mixing calculation and formatting** | 13-61 | F13 | Formatting cannot change without touching the money rules |
| **`double` for money** | 16, 21, 29, 33, 36 | F14 | Totals can carry binary error (0.40 + 0.20 is 0.6000000000000001 before formatting) |
| **Locale-dependent formatting**: `String.format` uses the default locale | 15, 55, 59 | (new, F15) | On a machine with a comma-decimal locale, `0.40` prints as `0,40` |
| **Null category crashes**: `r.category.equals(...)` | 27, 43 | (new, F16) | A row with no category throws `NullPointerException` and no report is produced |

F15 and F16 are found by this characterisation; they are added to the fault tracker in the README.

## Characterisation test table

Arrange for every case: the seam below with `now = 2027-02-15T18:00` and the default locale `en`. So the first line is always `OVERTIME PENALTY REPORT 2027-02-15` and the second is the column header exactly as below (spaces matter):

```text
OVERTIME PENALTY REPORT 2027-02-15
ROOM     ORGANISER  TYPE   MINUTES   PENALTY
```

Rows booked to end at 12:00 that day unless stated. Each case asserts the **whole** returned string.

| ID | Rows (room, organiser, category, booked end, checked out) | Exact lines after the header | Last line | What it pins |
|---|---|---|---|---|
| CH-01 | none | (none) | `0 overtime, total penalties 0.00` | Empty report format |
| CH-02 | SR-101, CLUB-A, CLUB, 12:00, 12:15 | `SR-101   CLUB-A     CLUB        15      0.00` | `1 overtime, total penalties 0.00` | Club grace boundary, inside: 15 minutes is free **but the row is still listed and counted** |
| CH-03 | SR-101, CLUB-A, CLUB, 12:00, 12:16 | `SR-101   CLUB-A     CLUB        16      0.40` | `1 overtime, total penalties 0.40` | Club grace boundary, outside: (16 - 15) x 0.40 |
| CH-04 | LAB-204, DEPT-CSE, DEPT, 12:00, 12:30 | `LAB-204  DEPT-CSE   DEPT        30      0.00` | `1 overtime, total penalties 0.00` | Department grace, inside |
| CH-05 | LAB-204, DEPT-CSE, DEPT, 12:00, 12:31 | `LAB-204  DEPT-CSE   DEPT        31      0.20` | `1 overtime, total penalties 0.20` | Department grace, outside: (31 - 30) x 0.20 |
| CH-06 | SR-101, CLUB-A, CLUB, 12:00, 12:00 | (none) | `0 overtime, total penalties 0.00` | On time: skipped, not counted (`over <= 0`) |
| CH-07 | SR-101, CLUB-A, CLUB, 12:00, 11:50 | (none) | `0 overtime, total penalties 0.00` | Early check-out (negative minutes) skipped |
| CH-08 | HALL-1, CLUB-A, CLUB, 17:00, not checked out | `HALL-1   CLUB-A     CLUB        60     18.00` | `1 overtime, total penalties 18.00` | Open row uses "now" (18:00): 60 minutes, (60 - 15) x 0.40 |
| CH-09 | SR-101, GUEST-1, GUEST, 12:00, 12:10 | `SR-101   GUEST-1    GUEST       10     10.00` | `1 overtime, total penalties 10.00` | **SD-01**: any other category pays 1.00 per minute, no grace |
| CH-10 | CH-03 row and CH-05 row, in that order | both lines, in input order | `2 overtime, total penalties 0.60` | Total and count; `double` sum 0.6000000000000001 prints as `0.60` |
| CH-11 | SR-101, CLUB-ROBOTICS, CLUB, 12:00, 12:16 | `SR-101   CLUB-ROBOTICS CLUB        16      0.40` | `1 overtime, total penalties 0.40` | `%-10s` does not truncate: a 13-character organiser pushes the columns right |
| CH-12 | SR-101, CLUB-A, (null category), 12:00, 12:20 | (no output) | throws `NullPointerException` | F16: current behaviour is a crash, pinned, not fixed |

Also pinned by CH-03 with check-out at 12:16:59: `ChronoUnit.MINUTES.between` truncates seconds, so the row still shows `16` and `0.40`.

## Suspected defect log

| ID | SD-01 |
|---|---|
| Found by | Characterisation case CH-09 (and the `else` branches, lines 35-37 and 51-53) |
| Current behaviour | Any category other than `CLUB` and `DEPT` is charged 1.00 per minute from the first minute, with no grace period |
| Why we suspect it | No approved rate exists for a third category; the value 1.00 appears nowhere in the briefs or the rules; CR-01 is about to add `EXTERNAL_GUEST`, which would fall into this branch |
| Impact | An external guest 10 minutes late pays 10.00, while a club pays 0.00 |
| Decision | **Not changed during refactoring.** The refactoring keeps CH-09 passing. The rate is a question for the requirement owner (facilities office), raised as GitHub issue [#32](https://github.com/aland-gailan/facility-reservation/issues/32) |
| Owner and next decision point | Requirement owner; before the external guest flag is turned on in production |

## The seam

The public signature `public static String build(List<OvertimeRow> rows)` stays exactly as it is; every existing caller keeps working. One package-private overload takes the time as a parameter:

```java
// Design listing, not compiled.
public static String build(List<OvertimeRow> rows) {
    return build(rows, LocalDateTime.now());             // the only clock read, at the edge
}

static String build(List<OvertimeRow> rows, LocalDateTime now) {   // package-private seam
    String out = "OVERTIME PENALTY REPORT " + now.toLocalDate() + "\n";
    ...
    over = ChronoUnit.MINUTES.between(r.bookedEnd, now);  // was LocalDateTime.now()
    ...
}
```

This is the only change made before the characterisation suite exists. It is safe to make blind because it only replaces two clock reads with one read passed down; the header and open rows now see the **same** instant, which the old code did not guarantee (a run across midnight could print one date in the header and measure open rows against the next day).

## Refactoring sequence

Each step is small, keeps the public signature, and is guarded by the whole suite CH-01 to CH-12, which must give the identical string after every step.

| Step | Refactoring | What changes | Cases that guard it most |
|---:|---|---|---|
| 1 | Introduce the seam (above) | Two clock reads become one parameter | CH-08 (open row), all cases' header |
| 2 | **Extract Method** `penaltyFor(String category, long over)` from the first copy of the branches | One place for the rates | CH-02 to CH-05, CH-09, CH-12 |
| 3 | Replace the second copy with a call to `penaltyFor` | Removes the duplication (F11) | CH-08 (the only open-row case) |
| 4 | **Extract Method** `minutesOver(OvertimeRow r, LocalDateTime now)` | One place for the "checked out or still open" choice | CH-06, CH-07, CH-08 |
| 5 | **Extract Method** `formatLine(...)` and `formatFooter(int count, double total)` | Formatting separated from calculation (F13) | CH-01, CH-10, CH-11 |
| 6 | Name the constants: `CLUB_GRACE = 15`, `CLUB_RATE = 0.40`, `DEPT_GRACE = 30`, `DEPT_RATE = 0.20`, `FALLBACK_RATE = 1.00` | No behaviour change (F10) | CH-02 to CH-05, CH-09 |
| 7 | **Extract Class / Move Method**: `penaltyFor` moves into `OvertimePenaltyCalculator`, formatting into `OvertimeReportFormatter` | Calculation and formatting become separately testable | the whole suite |

Not done in this sequence, on purpose: changing `double` to `BigDecimal` (F14), fixing the locale (F15) and handling a null category (F16) all change output in some case, so they are behaviour changes, each needing its own decision and its own updated characterisation case. SD-01 is not touched.

## What this evidence does not show

- The expected strings were derived by reading the code and reproducing its `String.format` patterns with a short script, not by running the Java; a run could still differ (for example on line endings).
- The locale assumption (`en`) is part of the arrangement; on another locale CH-03 and others would differ, which is F15.
