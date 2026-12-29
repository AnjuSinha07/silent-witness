
# SILENT WITNESS — AI CODING INSTRUCTIONS

## 1. Project Overview

Silent Witness is a privacy-first, anonymous campus safety reporting
platform being developed as a college hackathon project.

Its purpose is to help students report campus safety concerns
and allow the community to view aggregated safety patterns.

The current MVP is specifically designed for the NSUT Dwarka campus.

Future expansion to residential communities, workplaces and
other public spaces is a long-term vision, not part of the
current MVP scope.

## 2. Before Writing Code

Before making changes:

1. Read `docs/PROJECT_CONTEXT.md` if it exists.
2. Read `docs/architecture.md`.
3. Read `docs/api-contracts.md`.
4. Read `src/lib/types.ts`.
5. Read `supabase/schema.sql` when working with the database.
6. Read `docs/PROGRESS.md` if it exists.
7. Inspect the existing project structure and relevant files.
8. Check `package.json` before installing dependencies.

Do not assume that a feature has been implemented merely
because it appears in the documentation.

Distinguish between:
- Completed implementation
- Work in progress
- Planned functionality

## 3. Technology Stack (Locked)

Frontend:
- Next.js
- React
- TypeScript
- Tailwind CSS

Backend:
- Next.js Route Handlers
- Node.js

Database and authentication:
- Supabase
- PostgreSQL
- Supabase Auth

Mapping:
- Leaflet
- React Leaflet
- OpenStreetMap

Other libraries:
- Zod for validation
- Recharts for charts
- lucide-react for icons
- Optional React Hook Form

Deployment:
- Vercel

Do not introduce a different framework, database,
backend language or architecture without approval
from the project lead.

## 4. Core Features

The planned MVP includes:

1. Anonymous safety report submission.
2. Predefined campus reporting areas.
3. Safety concern categories.
4. Broad time buckets.
5. Aggregation of qualifying reports.
6. Campus safety heatmap.
7. Community support through upvotes.
8. Admin dashboard with aggregate statistics.
9. Admin authentication.

Follow the API contracts and project documentation
when implementing these features.

## 5. Privacy and Security Rules

These rules are mandatory.

- Never expose individual raw reports through public APIs.
- Never request a student's name, phone number or email
  in the anonymous reporting form.
- Use predefined approximate campus areas instead of
  precise GPS coordinates.
- Use broad time buckets.
- Validate incoming data using Zod.
- Implement appropriate server-side rate limiting.
- Enforce the minimum five-report publication threshold
  on the server.
- Upvotes must never increase report counts.
- Admin APIs must verify authentication and admin permissions.
- Public APIs must return aggregated data only.
- Do not claim absolute anonymity.
- Do not claim that five reports guarantee complete privacy.
- Do not claim that voter tokens represent unique real people.
- Do not expose internal database identifiers or raw report
  records unnecessarily.

Never put secrets in frontend code.

Never commit:
- `.env.local`
- Supabase service-role keys
- Database passwords
- GitHub tokens
- Other private credentials

Use `.env.example` with placeholder values.

Keep service-role credentials server-side only.

## 6. Database Rules

The existing database schema is in:

`supabase/schema.sql`

Existing tables:

- campus_areas
- reports
- community_concerns
- upvotes
- admin_users

Do not independently modify the database schema.

Any proposed schema change must first be discussed
with the project lead.

Do not execute destructive SQL commands or change
database permissions without approval.

## 7. API Contract Rules

The shared API contract is:

`docs/api-contracts.md`

Follow its request formats, response formats,
field names and error handling.

Do not independently rename API fields or change
endpoint behaviour.

If a contract change is necessary, propose it first
and wait for approval.

## 8. Shared Code Rules

- Use TypeScript.
- Prefer reusable components.
- Keep files organized in their existing folders.
- Use the existing shared types.
- Follow existing naming conventions.
- Avoid unnecessary dependencies.
- Write readable, beginner-friendly code.
- Handle loading, error and empty states.
- Do not duplicate existing functionality.
- Do not overwrite another teammate's work.
- Do not modify shared configuration files without approval.

## 9. Git Collaboration Rules

The `main` branch is the stable integration branch.

- Never push directly to `main`.
- Work only on your assigned feature branch.
- Commit related changes with clear messages.
- Push your branch to GitHub.
- Open a Pull Request for review.
- Do not merge your own PR without project lead approval.
- Do not force-push shared branches.

Before submitting a PR:
- Check the changed files.
- Run lint checks.
- Run the build where applicable.
- Report any unfinished functionality.

Avoid modifying files owned by another teammate.

## 10. Team Responsibilities

Project Lead:
- Architecture and coordination
- Shared documentation and contracts
- Campus area decisions
- Code review and integration
- Database schema approval

Frontend Developer:
- Homepage and navigation
- Reporting form interface
- Campus map interface
- Reusable UI components
- Admin dashboard interface

Backend Developer:
- Supabase integration
- Report submission API
- Validation
- Aggregation and publication logic
- Upvote API
- Admin authentication and statistics

Coordinate shared-file changes before editing them.

## 11. AI Working Instructions

Before implementing a task:

1. Explain what you understand about the task.
2. Inspect relevant existing files.
3. Identify dependencies and shared files.
4. Propose the implementation approach.
5. Ask before changing architecture or shared contracts.

Do not recreate the application from scratch.

Do not replace working code just to use a different
coding style.

Do not invent completed features or test results.

At the end of each task, report:
- Files created
- Files modified
- Functionality implemented
- Commands/tests executed
- Remaining issues
- Any changes requiring project lead approval

Keep documentation updated when implementation progress changes.

## 12. Next.js Instructions

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
