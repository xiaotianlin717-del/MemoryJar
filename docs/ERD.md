# Database / ER model status

## Current release

There is **no database and no deployed ER model**. The app persists one flat array of memory objects in a browser storage key. Do not apply a migration or infer that the diagram below is a real schema.

## Future PostgreSQL proposal only

The following ER sketch is a planning aid for a future server-backed version. It is not implemented, migrated, or tested. Every user-owned relationship will need database constraints and RLS policies before use.

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : "future: owns"
  AUTH_USERS ||--o{ MEMORIES : "future: owns"
  MEMORIES ||--o{ MEMORY_TAGS : "future: tagged through"
  TAGS ||--o{ MEMORY_TAGS : "future: tagged through"
  MEMORIES ||--o{ MEMORY_ASSETS : "future: has private assets"
  AUTH_USERS ||--o{ TIME_CAPSULES : "future: owns"

  AUTH_USERS {
    uuid id PK
  }
  PROFILES {
    uuid id PK
    text display_name
    text timezone
  }
  MEMORIES {
    uuid id PK
    uuid user_id FK
    text title
    text content
    date memory_date
    boolean is_favorite
    timestamptz deleted_at
  }
  TAGS {
    uuid id PK
    uuid user_id FK
    text name
  }
  MEMORY_TAGS {
    uuid memory_id FK
    uuid tag_id FK
    uuid user_id FK
  }
  MEMORY_ASSETS {
    uuid id PK
    uuid memory_id FK
    uuid user_id FK
    text storage_path
  }
  TIME_CAPSULES {
    uuid id PK
    uuid user_id FK
    timestamptz opens_at
  }
```

See [architecture notes](ARCHITECTURE.md) for scope and proposed ownership constraints.
