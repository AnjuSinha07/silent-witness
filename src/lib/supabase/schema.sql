
-- SILENT WITNESS
-- Initial PostgreSQL Database Schema
-- Run in the Supabase SQL Editor.

-- 1. CAMPUS AREAS
-- Predefined approximate campus areas.
CREATE TABLE campus_areas (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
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

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. AGGREGATED COMMUNITY CONCERNS
-- Only qualifying concerns are published.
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

    report_count INTEGER NOT NULL CHECK (report_count >= 5),

    upvote_count INTEGER NOT NULL DEFAULT 0
        CHECK (upvote_count >= 0),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE (area_id, category, time_bucket)
);

-- 4. UPVOTES
-- One support record per voter token per concern.
CREATE TABLE upvotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    concern_id UUID NOT NULL
        REFERENCES community_concerns(id)
        ON DELETE CASCADE,

    voter_token_hash TEXT NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW(),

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

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. INDEXES
CREATE INDEX idx_reports_area_category
ON reports(area_id, category);

CREATE INDEX idx_reports_created_at
ON reports(created_at);

CREATE INDEX idx_concerns_area
ON community_concerns(area_id);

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

