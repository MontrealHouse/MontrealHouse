# Database

The database is PostgreSQL 18, described by [`schema.prisma`](./schema.prisma) and changed only through the migrations in [`migrations/`](./migrations/). The schema file is the source of truth. The principles of the model and the rules of each table are in [`docs/architecture/overview.md`](../docs/architecture/overview.md), "Data model"; this page draws the tables and their links for a reader who has not opened the schema yet. `RUNBOOK.md`, "Local database and mail", describes the local database and the commands that change it.

## Diagrams

The diagrams show the 11 models in three areas. `PK`, `FK` and `UK` mark primary, foreign and unique keys; the text after each column gives its constraints. Prisma's own `_prisma_migrations` table is not shown.

`NewsType` and `News` have `createdById` and `updatedById`, both pointing to `AdminUser` with `onDelete Restrict`. The diagrams list these columns but do not draw these links.

### Admin, sessions and audit

```mermaid
erDiagram
    AdminUser ||--o{ Session : "userId"
    AdminUser ||--o{ AuditLog : "userId"

    AdminUser {
        String id PK "not null, default uuidv7()"
        String email UK "not null, citext"
        String passwordHash "not null"
        AdminRole role "not null"
        Boolean isActive "not null, default true"
        DateTime lastLoginAt "nullable"
        DateTime createdAt "not null, default now()"
        DateTime updatedAt "not null, set on update"
    }

    Session {
        String id PK "not null, hash of the session token"
        String userId FK "not null, → AdminUser, onDelete Cascade"
        DateTime expiresAt "not null"
        DateTime createdAt "not null, default now()"
    }

    AttemptWindow {
        String key PK "not null"
        Int count "not null, default 0"
        DateTime resetAt "not null"
    }

    AuditLog {
        String id PK "not null, default uuidv7()"
        String userId FK "not null, → AdminUser, onDelete Restrict"
        String entity "not null"
        String entityId "not null"
        String locale "nullable"
        AuditAction action "not null"
        Json diff "nullable"
        DateTime createdAt "not null, default now()"
    }
```

### Form submissions

```mermaid
erDiagram
    Lead {
        String id PK "not null, default uuidv7()"
        String firstName "not null"
        String lastName "nullable"
        String phone "not null, E.164"
        LeadCallTime callTime "not null"
        LeadPurpose purpose "not null"
        LeadInterest interest "not null"
        LeadEntry entry "not null"
        String locale "not null"
        String pageUrl "nullable"
        String utmSource "nullable"
        String utmMedium "nullable"
        String utmCampaign "nullable"
        String utmContent "nullable"
        String utmTerm "nullable"
        DeliveryStatus crmStatus "not null, default pending"
        Int crmAttempts "not null, default 0"
        DateTime crmAttemptedAt "nullable"
        String crmLastError "nullable"
        DeliveryStatus mailStatus "not null, default pending"
        Int mailAttempts "not null, default 0"
        DateTime mailAttemptedAt "nullable"
        String mailLastError "nullable"
        DateTime createdAt "not null, default now()"
        DateTime updatedAt "not null, set on update"
    }
```

### News

```mermaid
erDiagram
    NewsType |o--o{ News : "typeId"
    NewsType ||--o{ NewsTypeTranslation : "typeId"
    News ||--o{ NewsTranslation : "newsId"
    News ||--o{ NewsMedia : "newsId"
    NewsMedia ||--o{ NewsMediaTranslation : "mediaId"

    NewsType {
        String id PK "not null, default uuidv7()"
        String slug UK "not null"
        Int order "not null"
        Boolean isActive "not null, default true"
        String createdById FK "nullable, → AdminUser, onDelete Restrict"
        String updatedById FK "nullable, → AdminUser, onDelete Restrict"
        DateTime createdAt "not null, default now()"
        DateTime updatedAt "not null, set on update"
    }

    NewsTypeTranslation {
        String typeId PK,FK "not null, → NewsType, onDelete Cascade"
        String locale PK,UK "not null, unique with name"
        String name UK "not null, citext, unique with locale"
    }

    News {
        String id PK "not null, default uuidv7()"
        String slug UK "nullable"
        PublishStatus status "not null, default draft"
        String typeId FK "nullable, → NewsType, onDelete Restrict"
        DateTime publishedOn "nullable, date"
        Json draft "nullable"
        Int version "not null, default 0"
        DateTime firstPublishedAt "nullable"
        DateTime publishedAt "nullable"
        String createdById FK "nullable, → AdminUser, onDelete Restrict"
        String updatedById FK "nullable, → AdminUser, onDelete Restrict"
        DateTime createdAt "not null, default now()"
        DateTime updatedAt "not null, set on update"
    }

    NewsTranslation {
        String newsId PK,FK "not null, → News, onDelete Cascade"
        String locale PK "not null"
        String title "not null"
        String excerpt "nullable"
        Json body "nullable"
    }

    NewsMedia {
        String id PK "not null, default uuidv7()"
        String newsId FK "not null, → News, onDelete Cascade"
        Int order "not null, default 0"
        String publicId "not null"
        Int width "not null"
        Int height "not null"
    }

    NewsMediaTranslation {
        String mediaId PK,FK "not null, → NewsMedia, onDelete Cascade"
        String locale PK "not null"
        String accessibleText "not null"
    }
```

### Enums

All values are stored lower-case.

| Enum             | Values                                         |
| ---------------- | ---------------------------------------------- |
| `AdminRole`      | `superadmin`, `marketing`                      |
| `AuditAction`    | `create`, `update`, `delete`                   |
| `LeadInterest`   | `apartment`, `parking`                         |
| `LeadEntry`      | `callback`, `consultation`, `offer`, `parking` |
| `LeadPurpose`    | `living`, `investment`                         |
| `LeadCallTime`   | `any`, `09-12`, `12-15`, `15-19`               |
| `DeliveryStatus` | `pending`, `sending`, `sent`, `failed`         |
| `PublishStatus`  | `draft`, `published`                           |

## Keeping this page true

A migration that adds, removes or renames a table, a column, a relation or an enum value updates this page in the same pull request.
