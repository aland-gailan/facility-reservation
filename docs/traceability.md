# Traceability

Links each backlog item to its acceptance examples, test specifications, design classes and the starter faults it addresses (textbook section 4.7 and Appendix C.10). Updated by every pull request that adds or changes one of these links.

"Planned" means the identifier is reserved and the document that will hold it does not exist yet. It is not evidence.

## Stories and enabling items

| Item | Acceptance examples | Test specifications | Design classes | Starter faults addressed | Where |
|---|---|---|---|---|---|
| US-01 Inspect room availability | AQ-01 to AQ-05 | T-01 to T-06 (specified, Milestone 2) | `FacilityCoordinator.checkAvailability`, `ReservationPeriod`, `Reservation.conflictsWith`, `AvailabilityAnswer` ([02](milestone-1/02-initial-domain-model.md#class-diagram)) | F1, F4 | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#us-01-inspect-room-availability-without-creating-or-modifying-reservations) |
| US-02 Request with a result | Planned | Planned | `FacilityCoordinator.reserve`, `ReservationResult`, `RejectionReason`, `Reservation` ([02](milestone-1/02-initial-domain-model.md#class-diagram)) | F2, F3, F4 | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#ordered-product-backlog) |
| EN-01 Clock and repository interface | Not applicable | Planned | Planned | F1, F8 | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#ordered-product-backlog) |
| US-03 Category quotas and caps | Planned | Planned | Planned | F5, F6, F7 | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#ordered-product-backlog) |
| US-04 Reject past requests | Planned | Planned | Planned | F8 | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#ordered-product-backlog) |
| US-05 Cancel a reservation | Planned | Planned | Planned | none | [03-backlog-and-acceptance.md](milestone-1/03-backlog-and-acceptance.md#ordered-product-backlog) |

## Acceptance examples to test specifications

| Acceptance example | Outcome | State afterwards | Test specification |
|---|---|---|---|
| AQ-01 Empty schedule | Available | Unchanged | T-01 |
| AQ-02 Overlapping period | Unavailable | Unchanged | T-02 |
| AQ-03 Adjacent period | Available | Unchanged | T-03 |
| AQ-04 Different room, same time | Available | Unchanged | T-04 |
| AQ-05 Equal or reversed start and end | Invalid period | Unchanged | T-05 reversed, T-06 equal |

## Milestone 2: stories to tests, classes and faults

| Item | Test specifications | Design classes | Starter faults fixed in design | Where |
|---|---|---|---|---|
| US-01 | T-01 to T-06 | `FacilityCoordinator.checkAvailability`, `ReservationPeriod.overlaps` | F1, F4 | [M2 03](milestone-2/03-tdd-and-test-doubles.md#aaa-test-specification) |
| US-02 | T-07, T-17, T-18 | `ReservationResult`, `NotificationSender`, `ReservationNotice`, `NotificationStatus` | F3, F5 | [M2 02](milestone-2/02-interfaces-and-dip.md#notification-failure-policy) |
| EN-01 | T-15, T-16 (clock); all (repository fake) | `TimeSource`, `ReservationRepository`, `InMemoryReservationRepository` | F1, F8 | [M2 02](milestone-2/02-interfaces-and-dip.md#client-owned-ports) |
| US-03 | T-08 to T-14 | `BookingPolicy`, `StudentClubPolicy`, `AcademicDepartmentPolicy`, `OrganiserCategory` | F5, F6, F7 | [M2 01](milestone-2/01-smells-and-solid-model.md#policy-contract) |
| US-04 | T-15, T-16 | `FacilityCoordinator` with `TimeSource` | F8 | [M2 03](milestone-2/03-tdd-and-test-doubles.md#episode-2-past-date-rejection-with-the-injected-clock) |

## Decisions and assumptions

| Identifier | Recorded in | Used by |
|---|---|---|
| DN-1 In-memory storage behind a repository interface | [01-vision-and-scope.md](milestone-1/01-vision-and-scope.md#dn-1-in-memory-storage-behind-a-repository-interface) | EN-01 |
| DN-2 Half-open local date-time periods | [01-vision-and-scope.md](milestone-1/01-vision-and-scope.md#dn-2-half-open-local-date-time-periods) | US-01, AQ-03, AQ-05 |
| Q1 Enquiries about past periods are answered | [01-vision-and-scope.md](milestone-1/01-vision-and-scope.md#open-questions) | US-01 |

## Invariants to owning classes

| Invariant | Owner | Where |
|---|---|---|
| I1 Period start strictly before end | `ReservationPeriod` | [02](milestone-1/02-initial-domain-model.md#invariants-and-their-owners) |
| I2 Reservation always complete | `Reservation` | same |
| I3 No overlapping reservations in one room | `FacilityCoordinator` | same |
| I4 Stored reservations change only through the coordinator | `FacilityCoordinator` | same |
| I5 An enquiry never changes state | `FacilityCoordinator` | same |
| I6 Result is confirmed with one reservation or rejected with one reason | `ReservationResult` | same |
| I7 Quota and duration cap per category | `FacilityCoordinator` (Milestone 2: `BookingPolicy`) | same |
