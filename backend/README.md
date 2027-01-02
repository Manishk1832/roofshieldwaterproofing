# RoofShield Backend (Spring Boot)

Spring Boot 3.4 · Java 21 · Maven · PostgreSQL (same database as the Next.js site)

Pilot modules migrated so far: **Warranty certificates** and **Enquiries (leads)**.
Everything else (blogs, gallery, finance, operations, analytics, auth) still runs
in Next.js and will move module by module.

## Structure

```text
src/main/java/com/roofshield/
├── RoofShieldBackendApplication.java
├── config/      Security (admin API key filter + CORS)
├── common/      Shared errors, validation handling, phone helpers
├── warranty/    Entity, Repository, Service, Controller, DTOs
└── enquiry/     Entity, Repository, Service, Controller, DTOs
```

Each module follows the same layers: Controller → Service → Repository → Entity.
DTO records are the API contract; entities never leave the backend.

## Run it

You need **JDK 21** and **Maven** installed (`java -version`, `mvn -version`).

### Option A — demo mode (no PostgreSQL needed)

```powershell
cd D:\roofshield\backend
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

Uses an embedded H2 file database in `backend/data/` — perfect for testing
while the real PostgreSQL connection is being fixed.

### Option B — real PostgreSQL

```powershell
cd D:\roofshield\backend
$env:DB_URL="jdbc:postgresql://localhost:5432/roofshield"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your-password"
$env:ADMIN_API_KEY="choose-a-strong-key"
mvn spring-boot:run
```

Backend runs on **http://localhost:8080**. Health check:
`GET http://localhost:8080/actuator/health`

## API

Public (no key):
- `POST /api/lead` — website lead form
- `POST /api/warranty/verify` — `{ certificateNo, phone }`

Admin (header `X-Admin-Key: <ADMIN_API_KEY>`, default local value `dev-admin-key-change-me`):
- `GET  /api/admin/warranty?q=`
- `POST /api/admin/warranty` — issue certificate
- `PATCH /api/admin/warranty/{id}/revoke`
- `GET  /api/admin/enquiries?q=&status=&page=1&limit=25`
- `GET  /api/admin/enquiries/{id}`
- `PATCH /api/admin/enquiries/{id}` — status / priority / assignee / quotation / outcome

## Next.js wiring

Set in the Next.js `.env.local` when you want the site to use Spring Boot:

```text
SPRING_BOOT_API_URL=http://localhost:8080
SPRING_BOOT_ADMIN_KEY=dev-admin-key-change-me
```

Without these, Next.js keeps using its existing API routes, so nothing breaks
while the backend is being built.

## Roadmap

1. ✅ Warranty + Enquiries (this pilot)
2. Auth (Spring Security + JWT, existing users/roles tables) — replaces the API key
3. Blogs, gallery, quotations/PDF, email
4. Business (finance/invoices), operations (people/projects), analytics
5. Remove migrated Next.js API routes
