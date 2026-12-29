# SILENT WITNESS
### Turning individual safety concerns into collective awareness.

<p align="center">
  **A Privacy-First Campus Safety Intelligence Platform**
</p>

<p align="center">
  <a href="https://silent-witness-project.vercel.app/">Live Application</a> ·
  <a href="https://github.com/AnjuSinha07/silent-witness">Source Code</a>
</p>

---

## Overview

Safety concerns often exist long before they become visible as larger community problems. Yet individual experiences can remain isolated, making recurring patterns difficult to recognise.

**Silent Witness** addresses this gap.

Developed with NSUT Dwarka as its initial focus, Silent Witness is a privacy-first campus safety intelligence platform that transforms anonymous individual reports into meaningful, aggregated community insights.

Instead of functioning as a conventional complaint portal, the platform focuses on identifying patterns in reported safety concerns and making those patterns visible through interactive campus visualisations.

Its central principle is simple:

**People should be able to contribute to collective safety awareness without having to disclose their identity.**

---

## The Problem

Traditional reporting mechanisms can create barriers to participation:

- Individuals may hesitate to report concerns when personal identification is required.
- Isolated reports rarely communicate the broader pattern of a recurring issue.
- Safety information can remain scattered across different people and locations.
- Communities often lack an accessible way to understand where concerns are emerging.

The result is a gap between individual experiences and collective awareness.

## Our Approach

Silent Witness introduces an anonymous, threshold-based reporting system.

Users submit concerns associated with broad campus areas and time periods. The system groups matching reports and publishes a collective concern only after the reporting threshold is reached.

The resulting insights are presented through an interactive campus heatmap and an administrative analytics dashboard.

This approach prioritises **collective visibility over individual exposure**.

---

## Key Features

### 01. Anonymous Safety Reporting

A straightforward reporting interface allows users to submit campus safety concerns without creating an account or providing their identity.

Reports include:
- Campus area
- Concern category
- Time bucket
- Optional descriptive note

### 02. Threshold-Based Community Insights

Individual submissions are not directly displayed as public concerns.

Matching reports are aggregated, and a community concern becomes eligible for publication only after reaching the minimum threshold of **five reports**.

This helps prevent isolated submissions from being presented as established community patterns.

### 03. Interactive Campus Heatmap

An interactive campus map visualises published concerns geographically.

Users can explore aggregated safety patterns through:
- Campus-area visualisation
- Concern category filters
- Time-period filters
- Area selection and search
- Interactive concern markers

### 04. Community Upvoting

Users can upvote published concerns to indicate community interest.

The system prevents duplicate votes from the same anonymous voter and maintains upvote counts separately from report counts.

Importantly, **upvotes never contribute towards the publication threshold**.

### 05. Administrative Intelligence Dashboard

A dedicated administrative interface provides an aggregated overview of campus safety activity.

It includes:
- Total anonymous submissions
- Published community concerns
- Concern category breakdown
- Time-period distribution
- Aggregated reporting statistics

Administrative access is protected through Supabase Authentication.

### 06. Responsive User Experience

The interface is designed to remain accessible across desktop and mobile screen sizes, allowing users to interact with the platform across devices.

---

## Privacy by Design

Privacy is not an additional feature of Silent Witness. It is a foundational design decision.

| Design principle | Implementation |
|---|---|
| Identity protection | No user registration required for reporting |
| Location privacy | Broad campus areas instead of exact GPS coordinates |
| Time privacy | Reports use predefined time buckets |
| Aggregation | Minimum five matching reports for publication |
| Public visibility | Individual reports are not publicly exposed |
| Vote integrity | Upvotes are separate from report aggregation |
| Administrative access | Protected administrator authentication |

### Reporting Categories

The platform currently supports five concern categories:

- `poor_lighting`
- `harassment`
- `theft_snatching`
- `unsafe_public_space`
- `other`

### Reporting Workflow

1. A user submits an anonymous safety concern.
2. The backend validates the submitted information.
3. The report is stored in the database.
4. Matching reports are grouped using the relevant area, category, time bucket and reporting period.
5. The system checks whether the reporting threshold has been reached.
6. Once the threshold is met, an aggregated community concern can be published.
7. Published concerns become available for visualisation and community upvoting.

---

## Technical Architecture

Silent Witness uses a modern full-stack architecture with Next.js and Supabase.

### Technology Stack

| Component | Technology |
|---|---|
| Frontend framework | Next.js |
| UI library | React |
| Programming language | TypeScript |
| Styling | Tailwind CSS |
| Backend APIs | Next.js Route Handlers |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Input validation | Zod |
| Interactive maps | Leaflet, React Leaflet |
| Map data | OpenStreetMap |
| Heatmap visualisation | Leaflet.heat |
| Data visualisation | Recharts |
| Icons | Lucide React |
| Deployment | Vercel |

### Architecture Overview

```text
             USER
               |
       Anonymous Reporting
               |
               v
        NEXT.JS FRONTEND
               |
               v
        API ROUTE HANDLERS
               |
        Input Validation
             (Zod)
               |
               v
        SUPABASE DATABASE
               |
       Report Aggregation
               |
        Threshold Check
               |
       Minimum 5 Reports
               |
               v
      COMMUNITY CONCERNS
               |
        +------+------+
        |             |
        v             v
   CAMPUS MAP     ADMIN DASHBOARD
   & HEATMAP       & ANALYTICS
```

---

## Database Design

The application uses Supabase PostgreSQL to manage reporting, aggregated concerns and administrative functionality.

The database includes the following primary tables:

| Table | Purpose |
|---|---|
| `campus_areas` | Stores predefined campus area information |
| `reports` | Stores submitted anonymous reports |
| `community_concerns` | Stores threshold-qualified aggregated concerns |
| `upvotes` | Tracks anonymous votes on published concerns |
| `admin_users` | Supports administrator-related records |

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- A Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/AnjuSinha07/silent-witness.git
cd silent-witness
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Use your own Supabase project credentials.

**Security note:** Never commit `.env.local` or expose the Supabase secret key in client-side code.

### 4. Start the Development Server

```bash
npm run dev
```

Open the application at:

`http://localhost:3000`

---

## Project Scope and Future Direction

The current implementation is focused on NSUT Dwarka campus, providing a working foundation for privacy-first campus safety intelligence.

Potential future developments include:

- Expansion to additional educational institutions.
- Adaptation for workplaces and public spaces.
- More advanced trend analysis and reporting insights.
- Improved visualisation of recurring community concerns.
- Additional administrative monitoring capabilities.

These are proposed extensions, not claims about the current implementation.

---

## Team and Development

Silent Witness was developed collaboratively by a team of three student developers as part of a hackathon project.

The development process involved frontend engineering, backend development, database integration, API design, privacy-focused aggregation logic, interactive data visualisation and deployment.

Individual responsibilities and the use of AI-assisted development tools are documented in the project submission.

---

## Acknowledgements

We acknowledge the open-source technologies and services that made this project possible, including Next.js, React, Supabase, Leaflet, OpenStreetMap, Recharts, Tailwind CSS and Vercel.

---

<p align="center">

### SILENT WITNESS

**Trust Issues**

*Turning individual safety concerns into collective awareness.*

</p>


## Screenshots

### Homepage
![Silent Witness Homepage](./homepage.png)

### Interactive Campus Map
![Silent Witness Campus Map](./CampusMap.png)

### Admin Dashboard
![Silent Witness Admin Dashboard](./AdminDashboard.png)
