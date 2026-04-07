# Team 3 Step 1 - Scope Freeze and Interface Lock

Owner: Team 3 Lead
Date: 2026-04-02
Status: Completed

## Objective
Lock the functional testing scope and freeze expected API behavior before full execution.

## Sources Reviewed
- docs/# 📘 API Contract.txt
- docs/# 📘 Product Requirements Document.txt
- README.md
- backend/server.js

## Current Reality Check
Observed runtime implementation includes auth, ownership enforcement, and logging.

Implemented endpoints seen in backend/server.js:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/items
- POST /api/items
- GET /api/items/:id
- PUT /api/items/:id
- PATCH /api/items/:id/toggle
- DELETE /api/items/:id
- GET /api/health

Storage currently observed:
- MongoDB via Mongoose
- Current runtime uses MongoMemoryServer persistent fallback at `data/mongodb-fallback`

## Scope Decision for Team 3
Testing will be split into two tracks to support agile evidence collection.

Track A: Available now
- CRUD item behavior
- Validation behavior
- Filtering behavior
- Health endpoint behavior

Track B: Assignment 2 PoC required behavior
- Registration and login
- Auth-protected routes
- Ownership restrictions
- Logging and error logging verification

Execution status:
- Track A complete
- Track B complete

## Not-Feasible Rule
If a required endpoint or feature is not implemented in the shared branch by freeze time, mark test cases as Not-Feasible with clear reason and owner team.

## Team 1 and Team 2 Confirmation Required
Please confirm and sign below before Team 3 final execution run.

## Evidence Snapshot (Team 3)
Capture date: 2026-04-02

Observed server logs:
- POST /api/items 201 ... ownership_a@example.com
- PUT /api/items/:id 403 ... ownership_b@example.com
- DELETE /api/items/:id 403 ... ownership_b@example.com
- GET /api/items 401 anonymous
- DELETE /api/items/:id 204 ... ownership_a@example.com

Observed endpoint output summary:
- GET /api/items returned payload with fields:
	- id
	- ownerUserId
	- name
	- quantity
	- category
	- purchased
	- createdAt
	- updatedAt
- Ownership checks verified with 403 for non-owner update/delete
- Missing auth verified with 401
- GET /api/health returned: { "ok": true }

Interpretation for Step 1:
- Backend auth, item, and health endpoints are reachable.
- Ownership and auth guards are active and testable.
- Logging middleware and error logging are active.
- Runtime response shape for `/api/items` is direct array (contract wrapper decision still to be acknowledged by Team 1/2).

1) Branch and commit to test against:
- Branch: `team3-dev-branch`
- Commit SHA: `5038748`

2) API and auth readiness:
- Register endpoint ready: Yes
- Login endpoint ready: Yes
- Ownership checks ready: Yes
- Logging middleware ready: Yes
- Error logging ready: Yes

3) Contract lock timestamp:
- Date and time: 2026-04-02 (final verification run)

4) Authorized contacts:
- Team 1 contact:
- Team 2 contact:

Approvals:
- Team 1 lead signature:
- Team 2 lead signature:
- Team 3 lead signature: MeetAhalpara
