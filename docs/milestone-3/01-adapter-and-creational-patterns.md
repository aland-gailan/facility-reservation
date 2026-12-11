# Milestone 3, Deliverable 3.1: Legacy directory adapter and pattern selection

Domain B: University Room and Facility Reservation System. Sprint 2. Textbook alignment: Chapter 8. Design only.

## Where each brief requirement is answered

| Brief requirement (Deliverable 3.1) | Where it is answered |
|---|---|
| Class diagram: domain-owned port, adapter, external provider contract | [Adapter model](#adapter-model) |
| Translation and failure table: valid codes, unknown organiser, corrupted code, outage or timeout | [Translation and failure contract](#translation-and-failure-contract) |
| One additional pattern, genuinely justified, with wrapper order | [Decorator around notification](#decorator-around-notification) |
| One declined pattern and why | [Declined patterns](#declined-patterns) |

## Why an adapter is needed

Until Sprint 1 the caller passed the organiser's category into `reserve`. A caller could therefore claim to be a department and get department limits. From Sprint 2 the category comes from the university's **Legacy Staff/Club Directory**, an old HTTP service that returns raw codes and can fail. The coordinator must not learn HTTP or the codes, so a domain-owned port hides them (textbook section 8.5).

Change to the coordinator (names unchanged): `reserve(organiserId, roomId, start, end)` no longer takes a category; it asks `OrganiserDirectory` for it.

## Adapter model

```mermaid
classDiagram
    direction TB
    class FacilityCoordinator {
        -OrganiserDirectory directory
        +reserve(organiserId, roomId, start, end) ReservationResult
    }
    class OrganiserDirectory {
        <<interface>>
        +categoryOf(String organiserId) Optional~OrganiserCategory~
    }
    class DirectoryLookupException {
        -Failure failure
    }
    class LegacyDirectoryAdapter {
        -LegacyDirectoryClient client
        +categoryOf(String organiserId) Optional~OrganiserCategory~
        -translate(String rawCode) OrganiserCategory
    }
    class LegacyDirectoryClient {
        <<interface>>
        +fetch(String organiserId) LegacyDirectoryResponse
    }
    class HttpLegacyDirectoryClient {
        -URI baseUri
        -Duration timeout
        +fetch(String organiserId) LegacyDirectoryResponse
    }
    class LegacyDirectoryResponse {
        +int httpStatus
        +String body
    }
    FacilityCoordinator --> "1" OrganiserDirectory
    OrganiserDirectory <|.. LegacyDirectoryAdapter
    OrganiserDirectory ..> DirectoryLookupException : throws
    LegacyDirectoryAdapter --> "1" LegacyDirectoryClient
    LegacyDirectoryClient <|.. HttpLegacyDirectoryClient
    LegacyDirectoryClient ..> LegacyDirectoryResponse
```

| Element | Package (03) | Owned by | Role |
|---|---|---|---|
| `OrganiserDirectory` | domain | the domain (client-owned port) | "What category is this organiser?" in domain terms |
| `DirectoryLookupException` | domain | the domain | The only failure the coordinator sees, with a `Failure` reason: `PROVIDER_UNAVAILABLE`, `CORRUPTED_RECORD`, `UNEXPECTED` |
| `LegacyDirectoryAdapter` | infrastructure | us | Translates codes and failures; the only class that knows the codes |
| `LegacyDirectoryClient`, `HttpLegacyDirectoryClient`, `LegacyDirectoryResponse` | infrastructure | the provider contract, wrapped by us | `GET {baseUri}/organisers/{id}` with a 2-second timeout |

**Provider contract** (what the legacy directory does; our assumption, not checked against a real service): `200` with body `CAT=CLB` or `CAT=DPT`; `404` for an unknown organiser; `503` when down; it may hang.

## Translation and failure contract

| Provider behaviour | Adapter returns | Coordinator result | State afterwards |
|---|---|---|---|
| `200`, `CAT=CLB` | `Optional.of(STUDENT_CLUB)` | Continues; club policy applies | Depends on the rest of `reserve` |
| `200`, `CAT=DPT` | `Optional.of(ACADEMIC_DEPARTMENT)` | Continues; department policy applies | Same |
| `404` | `Optional.empty()` (unknown organiser) | `rejected(UNKNOWN_ORGANISER)` | Unchanged |
| `200` with an unrecognised or corrupted code (`CAT=XYZ`, `CAT=`, `garbage`, empty body) | throws `DirectoryLookupException(CORRUPTED_RECORD)` | `rejected(DIRECTORY_UNAVAILABLE)` | Unchanged |
| `503`, or any other `5xx` | throws `DirectoryLookupException(PROVIDER_UNAVAILABLE)` | `rejected(DIRECTORY_UNAVAILABLE)` | Unchanged |
| Timeout (no answer within 2 s) or connection refused | throws `DirectoryLookupException(PROVIDER_UNAVAILABLE)` | `rejected(DIRECTORY_UNAVAILABLE)` | Unchanged |
| Any unexpected exception from the client (for example a parser error) | throws `DirectoryLookupException(UNEXPECTED)`, keeping the cause | `rejected(DIRECTORY_UNAVAILABLE)` | Unchanged |

Rules: **a failure is never reported as "not found"**. Only a real `404` means unknown; a corrupted code or an outage must not become "unknown organiser" (that would tell a real club it does not exist). The system **fails closed**: no reservation is created when the category cannot be trusted. `RejectionReason` gains `UNKNOWN_ORGANISER` and `DIRECTORY_UNAVAILABLE`; `UNKNOWN_CATEGORY` can no longer be reached, because categories now arrive only as `OrganiserCategory` values from the adapter.

## Decorator around notification

**Need.** Facilities asked for an audit line for every notification attempt (who, which reservation, sent or failed). Putting that into `FacilityCoordinator` would bring back the F5 smell; putting it into `EmailNotificationSender` would mix auditing with email. A Decorator adds it around any sender without changing either (textbook section 8.6).

```mermaid
classDiagram
    direction TB
    class NotificationSender {
        <<interface>>
        +send(ReservationNotice notice)
    }
    class EmailNotificationSender {
        +send(ReservationNotice notice)
    }
    class AuditedNotificationSender {
        -NotificationSender inner
        -AuditLog audit
        +send(ReservationNotice notice)
    }
    class AuditLog {
        <<interface>>
        +record(String event, String reservationId)
    }
    NotificationSender <|.. EmailNotificationSender
    NotificationSender <|.. AuditedNotificationSender
    AuditedNotificationSender --> "1" NotificationSender : inner
    AuditedNotificationSender --> "1" AuditLog
```

**Exact execution order** of `AuditedNotificationSender.send(notice)`:

1. `audit.record("NOTICE_ATTEMPT", notice.reservationId())`
2. `inner.send(notice)`
3. If step 2 returned: `audit.record("NOTICE_SENT", id)`.
4. If step 2 threw `NotificationException`: `audit.record("NOTICE_FAILED", id)`, then **rethrow the same exception**, so the coordinator's failure policy (Milestone 2: stored, one attempt, `FAILED`) is unchanged.

The decorator adds no retry: "exactly one attempt" still holds. Wiring in the composition root: `new AuditedNotificationSender(new EmailNotificationSender(host), new FileAuditLog(path))`. `FacilityCoordinator` is not edited.

## Declined patterns

| Pattern | Why it is tempting | Why we declined it |
|---|---|---|
| **Abstract Factory** for "families" of policies, senders and repositories | Looks tidy for swapping a whole environment (test versus production) | We have one family. Tests already swap collaborators through the constructor; a factory hierarchy would add classes and no new choice |
| **IoC container** (for example Spring) | Automatic wiring | The composition root is one short method; a container would hide the wiring that the brief asks us to show, and add a framework to a design-only project |
| **Factory Method** for policy selection | Named in the brief | The policy map built once in the composition root already selects by category with no branch; a factory method would wrap a `Map.get` |

## What this evidence does not show

- The provider contract is our assumption; no real directory was called.
- The timeout of 2 seconds is a design value, not a measurement.
- No adapter code exists; Milestone 4's boundary tests specify how it would be tested against the real HTTP client.
