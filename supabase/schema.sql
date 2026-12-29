-- SILENT WITNESS
-- PostgreSQL Database Schema
-- This file documents the intended database structure.
-- Keep the existing Supabase database unchanged while reconciling schema changes.

-- BACKEND IMPLEMENTATION REQUIREMENTS
--
-- 1. Reports are anonymous and must not store personally identifying information.
-- 2. Raw reports must never be exposed through public APIs.
-- 3. A community concern becomes public only after at least 5 reports
--    for the same area, category, time bucket, and monthly period.
-- 4. Community concerns are aggregated monthly using period_start.
-- 5. Upvotes do not count toward the five-report publication threshold.
-- 6. One voter token may support a concern only once.
-- 7. Report and upvote endpoints must use rate limiting.
-- 8. Admin statistics require Supabase Auth and admin authorization.
-- 9. Public heatmap data must contain only aggregated qualifying concerns.
-- 10. Approximate campus areas are used instead of precise locations.


-- 1. CAMPUS AREAS
-- Predefined approximate campus areas.
CREATE TABLE campus_areas (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,

    -- Category is retained because the existing database uses this column.
    category TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 2. PRIVATE REPORTS
-- Individual anonymous submissions.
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

    area_id TEXT NOT NULL REFERENCES campus_areas(id),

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
-- Only concerns meeting the five-report threshold are published.
--
-- Concerns are aggregated by month.
-- period_start must always represent the first day of the month.
CREATE TABLE community_concerns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    area_id TEXT NOT NULL REFERENCES campus_areas(id),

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

    report_count INTEGER NOT NULL CHECK (report_count >= 5),

    upvote_count INTEGER NOT NULL DEFAULT 0
        CHECK (upvote_count >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Allows a separate concern record for each month.
    UNIQUE (area_id, category, time_bucket, period_start),

    -- period_start must always be the first day of its month.
    CONSTRAINT valid_month_start
        CHECK (period_start = date_trunc('month', period_start)::date)
);


-- 4. UPVOTES
-- One support record per voter token per concern.
CREATE TABLE upvotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    concern_id UUID NOT NULL
        REFERENCES community_concerns(id)
        ON DELETE CASCADE,

    voter_token_hash TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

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

CREATE INDEX idx_reports_area_category
ON reports(area_id, category);

CREATE INDEX idx_reports_created_at
ON reports(created_at);

CREATE INDEX idx_reports_area_time
ON reports(area_id, time_bucket);

CREATE INDEX idx_concerns_area
ON community_concerns(area_id);

-- Used for monthly concern aggregation/filtering.
CREATE INDEX idx_concerns_period
ON community_concerns(period_start);

CREATE INDEX idx_upvotes_concern
ON upvotes(concern_id);


-- 7. ROW LEVEL SECURITY
-- No public or authenticated-user policies are created here.
-- Access must be implemented through authorized server-side APIs.

ALTER TABLE campus_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_concerns ENABLE ROW LEVEL SECURITY;
ALTER TABLE upvotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;