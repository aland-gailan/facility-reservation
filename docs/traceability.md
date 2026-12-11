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
| US-03 | T-08 to T-14, T-39 | `BookingPolicy`, `StudentClubPolicy`, `AcademicDepartmentPolicy`, `OrganiserCategory` | F5, F6, F7 | [M2 01](milestone-2/01-smells-and-solid-model.md#policy-contract) |
| US-04 | T-15, T-16 | `FacilityCoordinator` with `TimeSource` | F8 | [M2 03](milestone-2/03-tdd-and-test-doubles.md#episode-2-past-date-rejection-with-the-injected-clock) |

## Milestones 3 and 4: changes to tests, classes and faults

| Item | Test specifications | Design classes | Faults or defects | Where |
|---|---|---|---|---|
| US-05 Cancel, and the lifecycle | T-19 to T-38 | `ReservationState`, 5 state classes, `TransitionResult`, `LifecycleStatus` | none | [M3 02](milestone-3/02-strategy-and-state-models.md#state-transition-table) |
| Legacy directory | BT-09 to BT-12 | `OrganiserDirectory`, `LegacyDirectoryAdapter`, `HttpLegacyDirectoryClient` | F6 (category from a trusted source) | [M3 01](milestone-3/01-adapter-and-creational-patterns.md#translation-and-failure-contract) |
| Layering (ADR-001) | check 6 in `scripts/check.sh` | all, by package | none | [M3 03](milestone-3/03-layered-package-architecture.md#permitted-dependency-matrix) |
| Legacy report | CH-01 to CH-12 | `OvertimePenaltyCalculator`, `OvertimeReportFormatter` (after step 7) | F9 to F16, SD-01 | [M4 01](milestone-4/01-legacy-characterisation-and-seam.md#characterisation-test-table) |
| CR-01 External guests (ADR-002) | BT-01 to BT-08, BT-13, J-1 to J-4 | `ExternalGuestPolicy`, `ApprovalGate`, `GuestClearanceGate`, `ClearanceRegister`, `FileClearanceRegisterAdapter`, `FeatureFlags` | SD-01 must be decided before the flag is ON | [M4 03](milestone-4/03-boundary-tests-flag-and-cicd.md#end-to-end-journeys) |

## Decisions and assumptions

| Identifier | Recorded in | Used by |
|---|---|---|
| DN-1 In-memory storage behind a repository interface | [01-vision-and-scope.md](milestone-1/01-vision-and-scope.md#dn-1-in-memory-storage-behind-a-repository-interface) | EN-01 |
| ADR-001 Four layers, domain-owned ports | [ADR-001](ADR-001-layered-architecture.md) | Milestones 3 and 4 |
| ADR-002 Clearance gate and default-off flag | [ADR-002](ADR-002-injected-change-and-flag.md) | Milestone 4 |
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
