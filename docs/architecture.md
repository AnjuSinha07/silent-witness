
# Silent Witness — System Architecture

 1. Project Overview

Silent Witness is a privacy-first campus safety reporting platform.

It allows students to submit anonymous safety concerns and helps the campus community identify recurring patterns through aggregated reports.

 2. Technology Stack

- Frontend: Next.js, React, TypeScript
- Styling: Tailwind CSS
- Backend: Next.js Route Handlers (Node.js)
- Database: PostgreSQL
- Database Platform: Supabase
- Authentication: Supabase Auth (admin only)
- Maps: Leaflet and OpenStreetMap
- Validation: Zod
- Charts: Recharts
- Deployment: Vercel

 3. Application Modules

### Student Interface
- Home page
- Anonymous report submission
- Campus safety map
- Category filters
- Community support through upvotes

### Admin Interface
- Secure admin login
- Aggregate safety statistics
- Category-wise trends
- Area-wise trends
- Time-based trends

 4. Core Architecture

Student Interface
       |
       v
Next.js Frontend
       |
       v
Next.js API Routes
       |
       v
Validation and Privacy Layer
       |
       v
PostgreSQL Database
       |
       v
Privacy-Preserving Aggregation
       |
       v
Published Campus Heatmap

Admin Dashboard
       |
       v
Authenticated Admin APIs
       |
       v
Aggregated Statistics

 5. Privacy Principles

- No personal identity is requested in the report form.
- Reports use approximate campus locations.
- Raw reports are never exposed through public APIs.
- Public hotspots appear only after the minimum independent-report threshold is met (k >= 5).
- Upvotes are support signals, not additional incident reports.
- Admin dashboards display aggregated information only.
- Data retention and deletion policies must be implemented.

6. Main Application Routes

| Route | Purpose |
|---|---|
| / | Home page |
| /report | Submit a report |
| /map | Campus safety map |
| /admin/login | Admin authentication |
| /dashboard | Admin dashboard |

7. Development Approach

- Project lead maintains the master repository.
- Team members clone the repository.
- Each member works on an assigned branch/module.
- Shared types and API contracts are agreed upon before parallel development.
- Changes are reviewed and merged into main.
- Main remains the stable integration branch.

 8. Future Scalability

The platform can later be adapted for residential communities, workplaces and other public spaces.
