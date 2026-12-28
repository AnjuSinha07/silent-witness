```sql
-- =========================================================
-- SILENT WITNESS
-- Initial PostgreSQL Database Schema
-- Campus-focused anonymous safety reporting MVP
-- =========================================================

-- 1. CAMPUS AREAS
-- Predefined approximate campus locations.

CREATE TABLE campus_areas (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 2. PRIVATE REPORTS
-- Individual anonymous submissions.
-- These records must never be exposed through public APIs.

CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    category TEXT NOT NULL CHECK (
        category IN (
            'poor_lighting',
            'harassment',
            'theft_snatching',
            'unsafe_public_space',
            'other'
        )
    ),

    area_id TEXT NOT NULL
        REFERENCES campus_areas(id),

    time_bucket TEXT NOT NULL CHECK (
        time_bucket IN (
            'morning',
            'afternoon',
            'evening',
            'night'
        )
    ),

    note VARCHAR(240),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 3. AGGREGATED COMMUNITY CONCERNS
-- Only concerns reaching the minimum report threshold
-- should be published by the backend.
--
-- period_start represents the first day of the
-- calendar month in which reports are grouped.

CREATE TABLE community_concerns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    area_id TEXT NOT NULL
        REFERENCES campus_areas(id),

    category TEXT NOT NULL CHECK (
        category IN (
            'poor_lighting',
            'harassment',
            'theft_snatching',
            'unsafe_public_space',
            'other'
        )
    ),

    time_bucket TEXT NOT NULL CHECK (
        time_bucket IN (
            'morning',
            'afternoon',
            'evening',
            'night'
        )
    ),

    period_start DATE NOT NULL,

    report_count INTEGER NOT NULL
        CHECK (report_count >= 5),

    upvote_count INTEGER NOT NULL DEFAULT 0
        CHECK (upvote_count >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_monthly_concern
        UNIQUE (
            area_id,
            category,
            time_bucket,
            period_start
        ),

    CONSTRAINT valid_month_start
        CHECK (
            EXTRACT(DAY FROM period_start) = 1
        )
);


-- 4. UPVOTES
-- One support record per voter token per concern.
-- Upvotes never contribute to report_count.

CREATE TABLE upvotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    concern_id UUID NOT NULL
        REFERENCES community_concerns(id)
        ON DELETE CASCADE,

    voter_token_hash TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_concern_upvote
        UNIQUE (concern_id, voter_token_hash)
);


-- 5. ADMIN USERS
-- Links Supabase Auth accounts to admin permissions.

CREATE TABLE admin_users (
    user_id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    role TEXT NOT NULL DEFAULT 'admin'
        CHECK (role IN ('admin')),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 6. INDEXES
-- Improve common database query performance.

CREATE INDEX idx_reports_area_category
ON reports(area_id, category);

CREATE INDEX idx_reports_created_at
ON reports(created_at);

CREATE INDEX idx_reports_area_time
ON reports(area_id, time_bucket);

CREATE INDEX idx_concerns_area
ON community_concerns(area_id);

CREATE INDEX idx_concerns_period
ON community_concerns(period_start);

CREATE INDEX idx_upvotes_concern
ON upvotes(concern_id);


-- 7. ROW LEVEL SECURITY
-- No public or authenticated-user policies are created.
-- Database access must be implemented through
-- authorized server-side APIs.

ALTER TABLE campus_areas ENABLE ROW LEVEL SECURITY;

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

ALTER TABLE community_concerns ENABLE ROW LEVEL SECURITY;

ALTER TABLE upvotes ENABLE ROW LEVEL SECURITY;

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;


-- =========================================================
-- IMPORTANT BACKEND IMPLEMENTATION REQUIREMENTS
-- =========================================================
--
-- 1. Validate every incoming report using Zod.
--
-- 2. Calculate period_start on the server.
--    Example: December 2026 -> 2026-12-01.
--
-- 3. Aggregate reports by:
--    area_id + category + time_bucket + period_start.
--
-- 4. Publish a concern only after at least five
--    qualifying independent reports.
--
-- 5. Upvotes must never increase report_count.
--
-- 6. Public APIs must return aggregated concerns only.
--
-- 7. Admin APIs must verify Supabase Auth and
--    admin_users permissions on the server.
--
-- 8. Keep the Supabase service-role key server-side.
--
-- 9. Implement rate limiting and appropriate
--    report-retention controls in the backend.
--
-- 10. Do not claim absolute anonymity or guarantee
--     that voter tokens represent unique real people.
--
-- =========================================================
-- END OF SCHEMA
-- =========================================================
```