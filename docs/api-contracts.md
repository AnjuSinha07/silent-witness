
# Silent Witness — API Contracts

Version: 1.0
Status: Initial development contract

## 1. Purpose

This document defines how the frontend communicates with the backend.

All team members must follow these API contracts to ensure smooth integration.

## 2. Base URL

Development: http://localhost:3000

All API endpoints use the prefix:

/api

Data format: JSON

## 3. Report Submission

### POST /api/reports

Purpose:
Submit an anonymous campus safety report.

Request body:

{
  "category": "poor_lighting",
  "areaId": "area_01",
  "timeBucket": "evening",
  "note": "Streetlight near the library is not working"
}

Allowed categories:

- poor_lighting
- harassment
- theft_snatching
- unsafe_public_space
- other

Allowed time buckets:

- morning
- afternoon
- evening
- night

Note is optional and must be short.

Successful response (201):

{
  "success": true,
  "message": "Report submitted successfully"
}

The response must not expose the private report ID.

## 4. Fetch Campus Heatmap

### GET /api/heatmap

Purpose:
Fetch published, privacy-preserving campus concerns.

Optional query parameters:

- category
- timeBucket

Successful response (200):

{
  "success": true,
  "concerns": [
    {
      "id": "concern_01",
      "areaId": "area_01",
      "category": "poor_lighting",
      "reportCount": 6,
      "timeBucket": "evening",
      "upvoteCount": 4
    }
  ]
}

Only concerns meeting the minimum independent-report threshold (k >= 5) may be published.

Never return individual raw reports.

## 5. Upvote a Community Concern

### POST /api/concerns/[id]/upvote

Purpose:
Allow a student to support an existing published concern.

Request body:

{}

Successful response (200):

{
  "success": true,
  "message": "Support recorded",
  "upvoteCount": 5
}

Rules:

- One support record per voter token per concern.
- Voter tokens are handled securely by the backend.
- Upvotes do not count as incident reports.
- Upvotes do not increase the independent-report threshold.
- Do not expose voter tokens.

## 6. Admin Statistics

### GET /api/admin/stats

Purpose:
Provide aggregate safety statistics to authenticated administrators.

Authentication:
Required. Supabase Auth.

Successful response (200):

{
  "success": true,
  "stats": {
    "totalReports": 25,
    "publishedConcerns": 4,
    "categoryBreakdown": [],
    "areaBreakdown": [],
    "timeTrends": []
  }
}

Only aggregate information is returned.

Unauthorized response (401):

{
  "success": false,
  "message": "Unauthorized"
}

## 7. Standard Error Format

All API errors should follow this structure:

{
  "success": false,
  "message": "A descriptive error message"
}

Common HTTP status codes:

- 200: Successful request
- 201: Resource created
- 400: Invalid request
- 401: Unauthorized
- 403: Forbidden
- 404: Resource not found
- 429: Too many requests
- 500: Internal server error

## 8. Security and Privacy Rules

- Report submission does not require student login.
- Never expose raw reports through public endpoints.
- Validate all incoming data using Zod.
- Use approximate campus areas, not precise personal locations.
- Apply rate limiting to report submission and upvoting.
- Only authenticated and authorized admins can access admin statistics.
- Enforce the aggregation threshold on the server.
- Do not count upvotes as independent reports.
- Never expose database credentials or service-role keys to the frontend.

## 9. Integration Rules

- Frontend must follow the request and response structures defined here.
- Backend must return the agreed response structures.
- Any API contract changes must be discussed with the project lead first.
- Shared TypeScript types will be maintained in src/lib/types.ts.
