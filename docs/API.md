# API

Base: `/api/v1`  
Swagger UI: `/api/docs`  
Envelope: `{ data, meta, error }`  
Locale: `Accept-Language` or `?lang=` (fallback `mr`)

## Highlights

- Public: `/stats/public`, `/geography/districts`, `/schools`, `/gallery`, `/videos`, `/news`, `/campaigns`, `/events`, `/academy/*`, `/partners`, `/contact`, `/content/:pageKey`
- Auth: `/auth/otp/request|verify`, `/auth/refresh`, `/auth/logout`, `/auth/me`, `/auth/sso/session`
- Onboarding: `POST /onboarding/schools`
- School: `/me/school`, `/me/journey`, `/levels/:n`, task complete, level submit, assessments, resources, CSR needs
- Company: `/company/schools`, interests, projects, PDF reports
- Admin: stats, schools, reviews decision, teachers, assessments, CMS, notifications, exports, users

See Nest controllers under `apps/api/src/modules` for the full surface.
