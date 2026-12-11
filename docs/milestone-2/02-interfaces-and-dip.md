# Milestone 2, Deliverable 2.2: Interface segregation, dependency inversion and composition root

Domain B: University Room and Facility Reservation System. Sprint 1. Textbook alignment: Chapter 6. Design only.

## Where each brief requirement is answered

| Brief requirement (Deliverable 2.2) | Where it is answered |
|---|---|
| Narrow, client-owned interfaces for notification, time source and storage | [Client-owned ports](#client-owned-ports) |
| Contrast with a fat interface | [Against a fat interface](#against-a-fat-interface) |
| Failure policy when notification fails after confirmation | [Notification failure policy](#notification-failure-policy) |
| Composition root with constructor injection of every collaborator and the policy map | [Composition root](#composition-root) |

## Client-owned ports

"Client-owned" means the interface is written from what `FacilityCoordinator` needs, in its own terms, and lives next to it, not next to the technology (textbook sections 6.1 to 6.4). Each port has only the methods the coordinator calls.

```java
// Design listing, not compiled.
public interface NotificationSender {
    /** Sends one notice. Throws NotificationException if the channel refuses it. */
    void send(ReservationNotice notice) throws NotificationException;
}

public interface TimeSource {
    /** The current campus local date-time. */
    LocalDateTime now();
}

public interface ReservationRepository {
    void add(Reservation reservation);
    List<Reservation> findByRoom(String roomId);           // for conflicts and availability
    int countActiveFor(String organiserId);                // for quotas
    List<Reservation> all();                               // read-only copy
    String nextId();                                       // "RES-1", "RES-2", ...
}

/** Value object: what the organiser is told. */
public record ReservationNotice(String reservationId, String organiserId,
                                String roomId, ReservationPeriod period) { }
```

| Port | Called by | Methods | Real implementation (infrastructure) | Test double (03) |
|---|---|---|---|---|
| `NotificationSender` | `FacilityCoordinator.reserve`, after storing | `send` | `EmailNotificationSender` | Spy; fault double |
| `TimeSource` | `FacilityCoordinator.reserve`, past-date rule | `now` | `SystemTimeSource` (wraps `LocalDateTime.now()`) | Stub (fixed time) |
| `ReservationRepository` | `reserve`, `checkAvailability`, `reservations` | `add`, `findByRoom`, `countActiveFor`, `all`, `nextId` | `InMemoryReservationRepository` (DN-1) | Fake (the same in-memory class) |

**Dependency inversion.** The coordinator (high level, reservation rules) and the email or storage code (low level) both depend on these interfaces. The interfaces are owned by the domain side, so swapping email for SMS or memory for a database changes no rule.

## Against a fat interface

A tempting alternative is one "services" interface for everything outside the rules:

```java
// Design listing, not compiled. The fat interface we did not choose.
public interface CampusServices {
    void sendEmail(String to, String subject, String body);
    void sendSms(String phone, String text);
    LocalDateTime now();
    ZoneId campusZone();
    void save(Reservation r);
    void delete(String id);
    List<Reservation> query(String sql);
    void exportCsv(Path file);
    void writeAuditLog(String line);
}
```

| Problem | What it costs us |
|---|---|
| `FacilityCoordinator` would depend on nine methods and call four | Any change to SMS, CSV or SQL forces the coordinator to be rebuilt and retested |
| A test double must implement all nine | A stub clock for T-11 would need dummy email, SQL and CSV methods; tests get noisy and brittle |
| `query(String sql)` leaks storage technology into the domain | Breaks DN-1: rules would start to depend on a database |
| `sendEmail(to, subject, body)` makes the coordinator format messages | Wording (P3) moves back into the coordinator: the F5 smell returns |

With three narrow ports the coordinator depends on exactly the seven methods it calls, and each test double implements only one small interface.

## Notification failure policy

A notification is sent **after** the reservation is stored. When it fails:

| Question | Policy |
|---|---|
| Is the reservation still stored? | **Yes.** The reservation was valid and is already in the repository. A failed message does not undo a valid booking |
| How many attempts? | **Exactly one.** No hidden retry inside the coordinator. Retrying is a decision for the caller or for a later design (Milestone 3 Decorator note) |
| What does the caller get? | `ReservationResult.confirmed(reservation, NotificationStatus.FAILED)`: confirmed, with the reservation ID, and a flag that the organiser was not told. No exception escapes |
| What does a rejection send? | **Nothing.** `send` is called zero times for every rejected request |
| What counts as failure? | `send` throws the declared `NotificationException`. Any other exception is a programming error and is not caught |

```java
// Design listing, not compiled. The end of FacilityCoordinator.reserve.
Reservation created = new Reservation(repository.nextId(), organiserId, category, roomId, period);
repository.add(created);
NotificationStatus status;
try {
    notifications.send(new ReservationNotice(created.id(), organiserId, roomId, period));
    status = NotificationStatus.SENT;
} catch (NotificationException e) {
    status = NotificationStatus.FAILED;   // stored anyway; one attempt only
}
return ReservationResult.confirmed(created, status);
```

`NotificationStatus` is a new enumeration {`SENT`, `FAILED`}. View B in Milestone 1 shows the confirmation; when the status is `FAILED` it adds the line "The organiser could not be notified. Tell them the reference directly."

## Composition root

All objects are created and connected in one place, at start-up, by constructor injection. No class creates its own collaborators, and no class looks them up.

```mermaid
flowchart LR
    subgraph root["FacilityReservationApp.main (composition root)"]
        direction TB
        repo["InMemoryReservationRepository"]
        clock["SystemTimeSource"]
        mail["EmailNotificationSender"]
        club["StudentClubPolicy"]
        dept["AcademicDepartmentPolicy"]
        map["policy map\nSTUDENT_CLUB -> club\nACADEMIC_DEPARTMENT -> dept"]
        fc["FacilityCoordinator"]
    end
    club --> map
    dept --> map
    repo -->|ReservationRepository| fc
    clock -->|TimeSource| fc
    mail -->|NotificationSender| fc
    map -->|"Map of OrganiserCategory to BookingPolicy"| fc
```

```java
// Design listing, not compiled.
public final class FacilityReservationApp {
    public static void main(String[] args) {
        ReservationRepository repository = new InMemoryReservationRepository();
        TimeSource timeSource = new SystemTimeSource();
        NotificationSender notifications = new EmailNotificationSender(args[0]); // mail host

        Map<OrganiserCategory, BookingPolicy> policies = Map.of(
                OrganiserCategory.STUDENT_CLUB, new StudentClubPolicy(),
                OrganiserCategory.ACADEMIC_DEPARTMENT, new AcademicDepartmentPolicy());

        FacilityCoordinator coordinator =
                new FacilityCoordinator(repository, timeSource, notifications, policies);

        new CoordinatorConsole(coordinator).run();   // the user interface
    }
}
```

Rules this wiring keeps:

- **Every collaborator is a constructor parameter** of `FacilityCoordinator`; it has no `new` for a port and no static lookup.
- **The policy map is built once, here.** The coordinator fails fast in its constructor if a value of `OrganiserCategory` has no policy, so a missing entry is found at start-up, not on the first request.
- **Tests use the same constructor** with doubles (03): the composition root is the only place that knows the real classes.

## What this evidence does not show

- No class was compiled. The listings fix names and signatures for later milestones.
- `EmailNotificationSender` and `CoordinatorConsole` are named but not designed; they are outside the Sprint 1 slice.
- The failure policy is a decision for this sprint. Whether organisers need a retry is a question for the requirement owner (Milestone 3 revisits it with the Decorator note).
