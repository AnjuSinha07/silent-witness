
# SILENT WITNESS

### Your report counts, even without your name.

**Turning individual safety concerns into collective campus awareness.**

<p align="center">
  <a href="https://silent-witness-project.vercel.app/">Live Application</a> ·
  <a href="https://github.com/AnjuSinha07/silent-witness">Source Code</a> ·
  <a href="https://drive.google.com/file/d/1rgin3c1zjUmez_R2_xIhSlgI1JMguE-G/view?usp=sharing">Watch Demo Video</a>
</p>

---

## About the Project

Silent Witness is a privacy-conscious campus safety reporting and incident mapping platform designed for **NSUT Dwarka**.

Students may hesitate to report safety concerns because they are uncomfortable sharing their identity or unsure whether individual complaints will receive attention. At the same time, information shared through informal channels can remain scattered, making recurring safety concerns difficult to identify.

Silent Witness aims to address this gap by providing a structured reporting system that groups similar concerns and makes recurring patterns visible through an interactive campus map.

Instead of displaying individual reports publicly, the platform uses a threshold-based publication approach to present aggregated concerns.

## The Problem

Campus safety concerns are not always communicated through organised channels.

- **Underreporting:** Students may hesitate to report incidents due to concerns about identity exposure.
- **Scattered Information:** Safety concerns shared through informal channels can remain fragmented.
- **Limited Pattern Recognition:** Individual reports do not easily reveal recurring concerns across campus areas.
- **Limited Visibility:** Without organised information, areas requiring attention can be difficult to identify.

## Our Approach

Silent Witness transforms individual safety reports into aggregated campus-level information.

Students can submit concerns using predefined campus areas, incident categories and broad time buckets. Similar reports are grouped together, and a concern becomes eligible for public display only after reaching a minimum reporting threshold.

This helps communicate recurring patterns without publicly displaying individual submissions.

## Key Features

### 1. Structured Safety Reporting

- Submit concerns without requiring a reporter login.
- Select from predefined campus areas.
- Choose an incident category.
- Select a broad time bucket.
- Add an optional short description.

### 2. Threshold-Based Publication

A concern becomes eligible for publication only when it receives **at least five matching reports**.

Reports must match across all four conditions:

- Same campus area
- Same incident category
- Same time bucket
- Same calendar month

This prevents individual or low-frequency submissions from appearing directly on the public map.

### 3. Interactive Campus Map

- View published campus safety concerns.
- Explore reported patterns across campus areas.
- Understand where recurring concerns have been identified.

### 4. Community Upvotes

Users can upvote existing published concerns to express support.

Upvotes are tracked separately and **do not increase the incident report count** or help a concern reach the publication threshold.

### 5. Admin Dashboard

- Admin authentication.
- Review aggregated concern information.
- View campus-level trends and statistics.
- Monitor published concern patterns.

### 6. Data Visualisation

The platform uses visual representations to make aggregated safety information easier to understand.

## Privacy-Conscious Design

Privacy is considered throughout the reporting and publication process.

**What the platform aims to protect:**

- Individual reports are not displayed as public posts.
- Sparse report groups are not published.
- Public information is presented in aggregated form.
- Predefined campus areas are used instead of requiring exact GPS coordinates.
- Broad time buckets are used instead of requiring precise incident timestamps.

**Important limitations:**

Silent Witness does not guarantee complete anonymity. Not requiring a reporter login does not mean that all technical metadata is necessarily unavailable to the backend. The platform may process technical information for operational purposes, and the publication threshold is a privacy-conscious design measure rather than a guarantee of anonymity.

The threshold may also mean that emerging or low-frequency concerns remain unpublished. Silent Witness is intended to support campus awareness and does not replace emergency services or official reporting channels.

## Incident Categories

The current reporting categories include:

| Category | Description |
|---|---|
| Poor Lighting | Areas with inadequate lighting |
| Harassment | Reported harassment-related concerns |
| Theft / Snatching | Theft or snatching-related concerns |
| Unsafe Public Space | Public spaces perceived as unsafe |
| Other | Concerns not covered by the predefined categories |

## How It Works

1. **Submit a Report:** A student selects a campus area, category and time bucket, and may add an optional description.
2. **Server-Side Validation:** The submitted information is validated before being processed.
3. **Report Aggregation:** Matching reports are grouped by area, category, time bucket and calendar month.
4. **Threshold Check:** The system checks whether the matching group has reached five reports.
5. **Publication:** Eligible aggregated concerns can appear on the interactive campus map.
6. **Community Support:** Users can upvote published concerns independently of the report count.
7. **Admin Review:** Administrators can access aggregated information through the dashboard.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js Route Handlers |
| Validation | Zod |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Mapping | Leaflet, React-Leaflet, OpenStreetMap |
| Data Visualisation | Recharts |
| Deployment | Vercel |

## System Architecture

The application follows a structured flow from report submission to aggregated campus awareness.

```text
             STUDENT INTERFACE
                    |
        Next.js + React + TypeScript
                    |
                    v
          SERVER-SIDE API LAYER
          Next.js Route Handlers
                    |
             Zod Validation
                    |
                    v
           SUPABASE POSTGRESQL
                    |
                    v
          REPORT AGGREGATION
                    |
       Match area, category, time
          bucket and month
                    |
                    v
           THRESHOLD CHECK
              5+ Reports
                    |
             +------+------+
             |             |
             v             v
       CAMPUS MAP      ADMIN DASHBOARD
         Leaflet          Recharts
```

Admin access is handled through Supabase Auth.

## Project Structure

The application is organised around the frontend interface, server-side API handling, database integration and visualisation components.

```text
silent-witness/
│
├── app/
│   ├── page.tsx
│   ├── components/
│   └── api/
│
├── public/
│
├── screenshots/
│   ├── homepage.png
│   ├── CampusMap.png
│   └── AdminDashboard.png
│
├── package.json
├── tsconfig.json
└── README.md
```

*This is a high-level overview. Refer to the repository for the complete implementation and current directory structure.*

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- A Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/AnjuSinha07/silent-witness.git
```

### 2. Navigate to the Project Directory

```bash
cd silent-witness
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add the required Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Replace the placeholder values with the credentials from your Supabase project.

**Security note:** Keep secret credentials private. Never commit `.env.local` or expose a Supabase secret key in client-side code or a public repository.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Screenshots

### Homepage

![Silent Witness Homepage](screenshots/homepage.png)

### Interactive Campus Map

![Silent Witness Campus Map](screenshots/CampusMap.png)

### Admin Dashboard

![Silent Witness Admin Dashboard](screenshots/AdminDashboard.png)

## Current Scope and Future Direction

The current MVP focuses on campus safety awareness at NSUT Dwarka.

Potential future improvements include:

- Stronger spam and abuse prevention.
- More detailed campus safety trend analysis.
- Improved administrative review workflows.
- Enhanced reporting and moderation capabilities.
- Potential expansion to other campuses and communities.

These are future directions and are not presented as completed features.

## Team Chronora

Built for the **Trust Issues** theme.

**Team Members**
- Sakshi
- Anju Sinha
- Navya Gupta

## Acknowledgements

- [Next.js](https://nextjs.org/) for the application framework.
- [React](https://react.dev/) for building the user interface.
- [Supabase](https://supabase.com/) for database and authentication services.
- [Leaflet](https://leafletjs.com/) and [OpenStreetMap](https://www.openstreetmap.org/) for mapping.
- [Recharts](https://recharts.org/) for data visualisation.
- [Vercel](https://vercel.com/) for deployment.

AI-assisted tools, including ChatGPT, were used for technical guidance, debugging assistance, framework understanding and documentation support. The team reviewed, adapted and integrated the project implementation.

---

<p align="center">
  <b>SILENT WITNESS</b><br>
  Because being heard shouldn't require revealing who you are.
  <br><br>
  <b>Team Chronora</b>
</p>



## Screenshots

### Homepage
![Silent Witness Homepage](./homepage.png)

### Interactive Campus Map
![Silent Witness Campus Map](./CampusMap.png)

### Admin Dashboard
![Silent Witness Admin Dashboard](./AdminDashboard.png)
