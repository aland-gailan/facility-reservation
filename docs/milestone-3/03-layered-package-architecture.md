# Milestone 3, Deliverable 3.3: Four-layer package architecture and dependency matrix

Domain B: University Room and Facility Reservation System. Sprint 2. Textbook alignment: Chapter 10. Design only.

## Where each brief requirement is answered

| Brief requirement (Deliverable 3.3) | Where it is answered |
|---|---|
| Every class in one of `ui`, `application`, `domain`, `infrastructure`; package diagram with dependency directions | [Package allocation](#package-allocation), [Package diagram](#package-diagram) |
| 4x4 permitted-dependency matrix and an automated check | [Permitted-dependency matrix](#permitted-dependency-matrix), [Automated check](#automated-check) |
| REP, CCP, CRP, ADP, SDP, SAP with our classes | [Package principles](#package-principles) |
| Entities versus value objects; repository interface owned by the domain | [Entities and value objects](#entities-and-value-objects), [Repository contract](#repository-contract) |

## Package allocation

| Package | Classes and interfaces | Responsibility |
|---|---|---|
| `ui` | `FacilityReservationApp` (composition root), `CoordinatorConsole` | Start the system; show Views A to C; turn input into calls |
| `application` | `FacilityCoordinator` | One use case per method: enquire, reserve, and the lifecycle operations; orders the checks |
| `domain` | `Reservation`, `ReservationPeriod`, `ReservationResult`, `ReservationNotice`, `TransitionResult`; `ReservationState`, `RequestedState`, `ConfirmedState`, `CheckedInState`, `CompletedState`, `CancelledState`; `BookingPolicy`, `StudentClubPolicy`, `AcademicDepartmentPolicy`; enumerations `OrganiserCategory`, `AvailabilityAnswer`, `RejectionReason`, `NotificationStatus`, `LifecycleStatus`; ports `ReservationRepository`, `TimeSource`, `NotificationSender`, `OrganiserDirectory`, `AuditLog`; exceptions `NotificationException`, `DirectoryLookupException` | The rules and the ports the rules need |
| `infrastructure` | `InMemoryReservationRepository`, `SystemTimeSource`, `EmailNotificationSender`, `AuditedNotificationSender`, `FileAuditLog`, `LegacyDirectoryAdapter`, `LegacyDirectoryClient`, `HttpLegacyDirectoryClient`, `LegacyDirectoryResponse` | Talk to memory, the clock, email, files and the legacy directory |

Every class named in Milestones 1 to 3 appears exactly once. The ports live in `domain` (dependency inversion): infrastructure implements them, and the domain never names an infrastructure class.

## Package diagram

```mermaid
flowchart TB
    subgraph ui["ui"]
        FRA["FacilityReservationApp"]
        CC["CoordinatorConsole"]
    end
    subgraph application["application"]
        FC["FacilityCoordinator"]
    end
    subgraph domain["domain"]
        direction LR
        M["Reservation, ReservationPeriod,<br/>ReservationResult, ReservationNotice,<br/>TransitionResult"]
        S["ReservationState, RequestedState,<br/>ConfirmedState, CheckedInState,<br/>CompletedState, CancelledState"]
        P["BookingPolicy, StudentClubPolicy,<br/>AcademicDepartmentPolicy"]
        E["OrganiserCategory, AvailabilityAnswer,<br/>RejectionReason, NotificationStatus,<br/>LifecycleStatus"]
        PT["ports: ReservationRepository, TimeSource,<br/>NotificationSender, OrganiserDirectory, AuditLog;<br/>NotificationException, DirectoryLookupException"]
    end
    subgraph infrastructure["infrastructure"]
        I1["InMemoryReservationRepository,<br/>SystemTimeSource"]
        I2["EmailNotificationSender,<br/>AuditedNotificationSender, FileAuditLog"]
        I3["LegacyDirectoryAdapter, LegacyDirectoryClient,<br/>HttpLegacyDirectoryClient, LegacyDirectoryResponse"]
    end
    ui --> application
    ui --> domain
    FRA -.->|"composition root only"| infrastructure
    application --> domain
    infrastructure -->|"implements ports"| domain
```

Arrows point from the package that depends to the package it depends on. `domain` has no outgoing arrow.

## Permitted-dependency matrix

Row depends on column. "Yes" is allowed, "No" is forbidden.

| From \ To | ui | application | domain | infrastructure |
|---|---|---|---|---|
| **ui** | Yes | Yes | Yes | Only `FacilityReservationApp` (composition root) |
| **application** | No | Yes | Yes | No |
| **domain** | No | No | Yes | No |
| **infrastructure** | No | No | Yes | Yes |

## Automated check

Our repository holds no Java to scan for imports, so the dependencies are recorded as data: [`docs/architecture/dependencies.csv`](../architecture/dependencies.csv), one row per class-to-class dependency (`from_class, from_package, to_class, to_package`), taken from the class diagrams of Milestones 2 and 3.

`scripts/check.sh` (check 6) reads every row and fails the gate, naming the row, if it breaks the matrix above or uses an unknown package. CI runs it on every pull request. It was shown to fail once on purpose: see [the deliberate violation](04-sprint-2-retrospective.md#deliberate-dependency-violation).

Limitation: the check is only as good as the CSV. If a diagram gains a dependency and the CSV is not updated, nothing fails. The review focus of every design pull request therefore includes "is `dependencies.csv` updated?". With real code, the same matrix would be checked from the imports (for example with ArchUnit).

## Package principles

Coupling figures from `dependencies.csv`: Ca counts classes outside the package that depend on it, Ce counts classes outside it that it depends on, instability I = Ce / (Ca + Ce).

| Package | Classes | Ca | Ce | I |
|---|---:|---:|---:|---:|
| ui | 2 | 0 | 13 | 1.00 |
| application | 1 | 2 | 15 | 0.88 |
| domain | 26 | 9 | 0 | 0.00 |
| infrastructure | 9 | 1 | 9 | 0.90 |

| Principle | How our packages meet it |
|---|---|
| **REP** (release-reuse equivalence) | `domain` is the unit another front end would reuse: rules, values and ports, released together, with no technology inside |
| **CCP** (common closure) | Classes that change for the same reason sit together: the five state classes change only when the lifecycle changes; the three legacy directory classes change only when the provider does |
| **CRP** (common reuse) | Someone using `domain` is not forced to take email or HTTP code with it; those are in `infrastructure` |
| **ADP** (acyclic dependencies) | The graph `ui -> application -> domain <- infrastructure` (and `ui -> infrastructure` for the root) has no cycle |
| **SDP** (stable dependencies) | Every arrow points toward a more stable package: ui (1.00) and infrastructure (0.90) depend on domain (0.00); application (0.88) depends on domain |
| **SAP** (stable abstractions) | `domain` is the most stable package and holds every abstraction the others depend on: 7 interfaces (the 5 ports, `BookingPolicy`, `ReservationState`). By the abstractness figure it is still mostly concrete (7 of 26, A = 0.27), because it also holds value objects and enumerations. We accept that: those types are stable business vocabulary, and the parts that do change (category rules, lifecycle stages) are behind interfaces |

## Entities and value objects

| Type | Kind | Why |
|---|---|---|
| `Reservation` | **Entity** | Identified by its ID (`RES-n`); its lifecycle state changes while it stays the same reservation |
| `ReservationPeriod` | Value object | Equal when start and end are equal; immutable; validated in its constructor |
| `ReservationNotice` | Value object | A record of what was sent; equality by content (the spy in T-07 compares it) |
| `ReservationResult`, `TransitionResult` | Value objects | Outcomes; immutable; created only by static factories |
| `OrganiserCategory`, `AvailabilityAnswer`, `RejectionReason`, `NotificationStatus`, `LifecycleStatus` | Value objects (enumerations) | A fixed set of values with no identity |
| State classes | Stateless strategies for the lifecycle | One shared instance each; neither entity nor data |

## Repository contract

Owned by `domain`; implemented by `InMemoryReservationRepository` in `infrastructure` (DN-1). Updated from Milestone 2 for the lifecycle:

```java
// Design listing, not compiled. Package domain.
public interface ReservationRepository {
    void add(Reservation reservation);              // pre: ID not already stored
    Optional<Reservation> findById(String id);
    List<Reservation> findActiveByRoom(String roomId);     // REQUESTED, CONFIRMED, CHECKED_IN only
    int countActiveFor(String organiserId);                // same definition of active
    List<Reservation> all();                               // read-only copy, never the internal list (F1)
    String nextId();
}
```

Changes from Milestone 2: `findByRoom` becomes `findActiveByRoom`, and `findById` is added for the lifecycle operations. Only active reservations conflict and count, so cancellation frees the room and the quota.

## What this evidence does not show

- The dependency check verifies the CSV, not code; it cannot see a dependency nobody recorded.
- Instability figures count classes recorded in the CSV, one level deep; they are a guide, not a measurement of a code base.
