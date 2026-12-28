
# SILENT WITNESS — PROJECT CONTEXT

## 1. Project Overview

**Project Name:** Silent Witness

**Project Type:** Privacy-first campus safety reporting platform

**Current Target:** NSUT Dwarka campus

**Project Stage:** Hackathon MVP development

Silent Witness is a platform that allows students to anonymously
report campus safety concerns and helps the campus community
understand recurring safety patterns through aggregated data.

The platform aims to make safety concerns more visible without
publicly exposing individual reports or reporters.

The current MVP is campus-focused. In the future, the platform
could be adapted for residential communities, workplaces and
other public spaces.

## 2. Problem We Are Addressing

Students may encounter safety concerns around campus, such as:

- Poorly lit areas
- Harassment concerns
- Theft or snatching concerns
- Unsafe public spaces
- Other campus safety issues

Individual concerns may remain isolated because students do not
always have a convenient way to report them or understand whether
similar concerns have been raised by others.

Silent Witness aims to provide:

1. A simple anonymous reporting interface.
2. A way to identify recurring concerns through aggregation.
3. A campus map showing qualifying safety patterns.
4. Community support signals through upvotes.
5. An aggregate-only dashboard for authorized administrators.

The platform is intended to support awareness and decision-making.
It does not guarantee safety, verify criminal incidents or replace
official campus emergency and reporting channels.

## 3. Core Product Workflow

### Student workflow

1. A student opens the platform.
2. The student selects a safety concern category.
3. The student selects a predefined campus area.
4. The student selects a broad time bucket.
5. The student may optionally enter a short note.
6. The report is submitted to the backend.
7. The backend validates and stores the report.
8. Qualifying reports contribute to aggregation.

The reporting form must not request a student's name, phone number
or email address.

### Community workflow

1. A student opens the campus map.
2. The map displays qualifying aggregated concerns.
3. The student can view the category, area, time bucket and
   aggregate report count.
4. The student can upvote an existing concern.

An upvote is a support signal. It is not a new incident report
and must never increase the report aggregation count.

### Admin workflow

1. An authorized administrator signs in.
2. The admin dashboard retrieves aggregate statistics.
3. The dashboard displays campus-level trends and summaries.
4. Individual raw reports must never be exposed through
   the public dashboard or public APIs.

## 4. Technology Stack

The project uses the following agreed stack.

| Layer | Technology |
|---|---|
| Frontend | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js Route Handlers |
| Runtime | Node.js |
| Database | PostgreSQL |
| Database platform | Supabase |
| Authentication | Supabase Auth |
| Validation | Zod |
| Maps | Leaflet, React Leaflet |
| Map data | OpenStreetMap |
| Charts | Recharts |
| Icons | lucide-react |
| Deployment | Vercel |

Do not introduce another backend framework, database or
architecture without approval from the project lead.

## 5. Architecture

The application follows a simple full-stack architecture.

Student / Admin Browser
        |
        v
Next.js Frontend
        |
        v
Next.js Route Handlers
        |
        v
Validation and Business Logic
        |
        v
Supabase PostgreSQL Database

The frontend communicates with backend endpoints.

The backend is responsible for:
- Validating incoming requests.
- Applying privacy rules.
- Saving reports.
- Aggregating qualifying reports.
- Managing upvotes.
- Enforcing admin permissions.
- Returning appropriate API responses.

The frontend must not directly expose privileged database access.

## 6. Reporting Categories

The current agreed categories are:

- poor_lighting
- harassment
- theft_snatching
- unsafe_public_space
- other

The user-facing interface may display more readable labels,
but API values must remain consistent with the shared contracts.

## 7. Time Buckets

Reports use broad time buckets:

- morning
- afternoon
- evening
- night

Do not collect precise incident timestamps from students
through the reporting form.

The backend may maintain its own timestamps for processing
and retention purposes.


## 8. Campus Reporting Areas

The project lead has approved 46 campus reporting options
for the Silent Witness MVP.

The complete approved list of display names and database IDs
is maintained in:

`docs/CAMPUS_AREAS.md`

The list covers:

1. Hostel Areas — 8
2. Academic Buildings — 9
3. Student & Common Areas — 7
4. Open & Recreation Areas — 6
5. Administration & Facilities — 5
6. Entry & Parking — 3
7. Campus Paths — 7
8. Other — 1

Important decisions:

- Each hostel is a separate reporting area.
- Alaknanda Hostel is explicitly included.
- Campus paths are separate reporting options.
- `Other / Can't Identify` is a fallback option, not a
  physical map location.
- Category headings organize the reporting form.
- Area IDs must remain consistent across frontend,
  backend and database.

## 9. Privacy and Aggregation Model

Privacy is a core design requirement.

### Report submission

- No account is required for student reporting.
- Do not request personal identity information.
- Use predefined campus areas.
- Use broad time buckets.
- Keep optional free-text notes short.
- Validate and sanitize submitted data.
- Apply appropriate server-side rate limiting.

### Aggregation

The planned publication threshold is:

**At least five qualifying independent reports.**

Only aggregated concerns meeting the threshold may appear
on the public map.

The threshold is a publication suppression rule, not a
complete privacy guarantee.

The backend must not publish raw reports.

The current schema uses monthly aggregation periods.
The aggregation process must calculate the first day of the
relevant calendar month on the server.

The backend must also ensure that upvotes do not contribute
to report counts.

### Important limitations

- Five reports do not automatically prove that five different
  people submitted them.
- Rate limiting and other abuse controls are necessary.
- Do not claim absolute anonymity.
- Hosting providers, infrastructure and monitoring systems
  may process technical metadata.
- Retention and deletion policies must be implemented and
  verified before claiming that reports are automatically deleted.

## 10. Upvote Model

Community members can support an existing concern.

The current database design uses a voter-token hash and a
unique constraint for each concern/token combination.

This is an abuse-control mechanism, not proof of one vote
per real person.

Upvotes:
- Are separate from reports.
- Do not contribute to the five-report threshold.
- Must not reveal voter identities.
- Must be validated by the backend.

## 11. Admin Access

Admin access uses Supabase Auth.

The `admin_users` table stores authorized admin user IDs.

Admin endpoints must:
- Verify the authenticated user.
- Verify that the user has admin permissions.
- Return aggregate statistics only.
- Never expose individual raw reports.

The frontend must never contain the Supabase service-role key.

## 12. API Endpoints

The shared API contract is maintained in:

`docs/api-contracts.md`

Current planned endpoints:

### Submit a report

`POST /api/reports`

Accepts:
- category
- areaId
- timeBucket
- optional note

### Retrieve aggregated concerns

`GET /api/heatmap`

Optional filters:
- category
- timeBucket

Returns qualifying aggregated concerns only.

### Upvote a concern

`POST /api/concerns/[id]/upvote`

Adds a support signal to an existing concern.

### Retrieve admin statistics

`GET /api/admin/stats`

Requires authenticated admin access.

Follow `docs/api-contracts.md` for exact request and
response structures.

## 13. Database Structure

The database schema is maintained in:

`supabase/schema.sql`

The five existing tables are:

### campus_areas

Stores predefined campus reporting areas.

### reports

Stores submitted safety reports.

### community_concerns

Stores aggregated concerns, including area, category,
time bucket, monthly period, report count and upvote count.

### upvotes

Stores hashed voter tokens associated with concerns.

### admin_users

Stores authorized administrator user IDs.

The schema has already been executed in the Supabase project,
and all five tables have been confirmed visible in Table Editor.

However, campus area records have not yet been inserted.

The existence of these tables does not mean all backend
business logic has been implemented.

## 14. Repository Structure

The project currently follows this structure:

```text
silent-witness/
│
├── docs/
│   ├── architecture.md
│   ├── api-contracts.md
│   ├── PROJECT_CONTEXT.md
│   └── PROGRESS.md
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── login/
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   │   └── stats/
│   │   │   ├── heatmap/
│   │   │   └── reports/
│   │   ├── map/
│   │   ├── report/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   ├── map/
│   │   ├── report/
│   │   └── ui/
│   │
│   ├── hooks/
│   │
│   └── lib/
│       ├── supabase/
│       │   ├── client.ts
│       │   └── server.ts
│       └── types.ts
│
├── supabase/
│   └── schema.sql
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── package.json
└── README.md
```

This represents the intended/current organization.
Some folders and routes are scaffolding and may not
contain implemented features yet.

## 15. Environment Configuration

The root `.env.example` documents required environment variables.

The local `.env.local` file contains actual project credentials
and must never be committed.

Variables:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

Security requirements:

- Never commit `.env.local`.
- Never share credentials in source code or screenshots.
- Never expose the service-role key in browser code.
- Keep privileged credentials server-side.
- Use placeholders in `.env.example`.

The project has a Supabase project created in the Mumbai region.
The project status was confirmed as Healthy.

## 16. Team Structure

The team has three members.

### Project Lead

Responsibilities:
- Maintain the master repository.
- Coordinate architecture and contracts.
- Finalize campus reporting areas.
- Review teammate changes.
- Test and integrate pull requests.
- Maintain project documentation.
- Approve shared schema and API changes.

### Frontend Developer

Responsibilities:
- Homepage and navigation.
- Reporting form UI.
- Campus map UI.
- Reusable components.
- Admin dashboard UI.

Frontend development may use mock data until backend
endpoints are ready.

### Backend Developer

Responsibilities:
- Supabase integration.
- Report submission API.
- Zod validation.
- Aggregation logic.
- Privacy and abuse controls.
- Upvote API.
- Admin authentication.
- Aggregate statistics API.

Coordinate changes to shared files before editing them.

## 17. Git Collaboration Workflow

The GitHub repository is private.

Repository:

https://github.com/AnjuSinha07/silent-witness

The project lead maintains `main`.

Teammates should:

1. Clone the repository.
2. Create or switch to their assigned branch.
3. Implement their assigned features.
4. Commit their changes.
5. Push their branch.
6. Open a Pull Request.
7. Wait for project lead review and approval.

Do not push directly to `main`.

Do not merge unreviewed code.

Keep repository access restricted to intended teammates.

## 18. Current Development Status

Already completed:

- Next.js project initialized.
- TypeScript, Tailwind CSS and App Router configured.
- Project folder structure created.
- Git repository initialized.
- Private GitHub repository created and connected.
- Initial commit pushed.
- Architecture documentation created.
- API contracts documented.
- Shared TypeScript types created.
- `.env.example` created.
- `.gitignore` configured to ignore `.env.local`.
- Supabase project created.
- Supabase environment variables configured locally.
- Supabase browser client created.
- Supabase server client created.
- PostgreSQL schema executed successfully.
- Five database tables confirmed in Supabase.
- Required dependencies installed.
- ESLint check passed.
- Production build passed.
- Local development server opened successfully.

Not yet implemented:

- Final campus area records.
- Actual report submission API.
- Server-side report validation.
- Report aggregation process.
- Five-report publication logic.
- Public heatmap API.
- Interactive campus map.
- Student reporting interface.
- Upvote API.
- Admin login interface and authorization flow.
- Admin statistics API.
- Rate limiting.
- Verified retention and deletion process.
- Deployment to Vercel.

Do not describe planned features as completed.

## 19. Development Priorities

Recommended implementation order:

1. Finalize shared data structures and campus area IDs.
2. Confirm API contracts and database requirements.
3. Develop backend report submission and validation.
4. Implement aggregation and publication threshold.
5. Develop public heatmap API.
6. Build the reporting form.
7. Build the campus map.
8. Implement upvotes.
9. Implement admin authentication and dashboard APIs.
10. Integrate frontend and backend.
11. Test privacy, validation and abuse controls.
12. Deploy and prepare the hackathon demonstration.

The project lead may adjust priorities as development progresses.

## 20. Important Instructions for AI Assistants

You are assisting with an existing collaborative project.

Do not:
- Rebuild the project from scratch.
- Change the agreed technology stack.
- Invent completed functionality.
- Change API contracts independently.
- Modify the database schema without approval.
- Expose secrets.
- Implement public access to raw reports.
- Claim absolute anonymity.
- Overcomplicate the MVP with unnecessary services.

Always:
- Read the relevant project documentation.
- Inspect existing code before editing.
- Reuse shared types and API contracts.
- Explain changes clearly.
- Keep implementation beginner-friendly.
- Identify files that may conflict with teammate work.
- Report tests and remaining limitations honestly.

The project lead makes final decisions about architecture,
shared contracts, database changes and integration.
