# Data model

Prisma schema: `apps/api/prisma/schema.prisma`

```mermaid
erDiagram
  User ||--o{ UserRole : has
  User ||--o{ OtpRequest : requests
  School ||--o{ UserRole : scoped
  District ||--o{ Taluka : contains
  Taluka ||--o{ School : locates
  School ||--o{ SchoolLevelProgress : progresses
  Level ||--o{ Task : contains
  Pillar ||--o{ Task : tags
  SchoolLevelProgress ||--o{ Submission : submits
  Submission ||--o{ Review : reviewed
  School ||--o{ SchoolNeed : lists
  Company ||--o{ CsrProject : funds
  School ||--o{ CsrProject : receives
  CsrProject ||--o{ ProjectStageEvent : tracks
```

Localized admin content uses JSON `{ mr, en?, hi? }` with Marathi required.
