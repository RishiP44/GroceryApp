# Team 3 Scope Freeze and Confirmation Checklist

Owner: Team 3 Lead
Date: 2026-04-02
Status: Completed

---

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

---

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

---

## Not-Feasible Rule
If a required endpoint or feature is not implemented in the shared branch by freeze time, mark test cases as Not-Feasible with clear reason and owner team.

---

## Team 1 and Team 2 Confirmation Checklist

### A. Endpoint Confirmation
- Confirm all supported endpoints and methods
- Confirm expected status codes per endpoint
- Confirm error response format

Evidence checkpoints already captured by Team 3:
- GET /api/items reachable
- GET /api/health reachable and returns `ok: true`
- Item payload observed as direct array (not wrapped in `success/data`)

Team 1 and Team 2 action on this mismatch:
- Confirm whether contract wrapper (`success`, `data`) is still mandatory.
- If yes, provide fix ETA.
- If no, approve revised contract format for testing baseline.

### B. Auth and Ownership Confirmation
- Confirm register/login routes are implemented
    - Implemented: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Confirm token format and header requirements
    - Token type: JWT
    - Response fields: `token`, `tokenType: "Bearer"`
    - Required header: `Authorization: Bearer <token>`
- Confirm ownership rules for get, update, delete
    - `GET /api/items` and `GET /api/items/:id` return only caller-owned items
    - `PUT /api/items/:id`, `PATCH /api/items/:id/toggle`, and `DELETE /api/items/:id` require ownership
    - Non-owner access returns `403 Forbidden`

### C. Data and Environment Confirmation
- Database type used in target branch:
    - MongoDB via Mongoose
    - Runtime currently using MongoMemoryServer persistent fallback at `data/mongodb-fallback`
- Required environment variables:
    - `PORT` (optional, default `3000`)
    - `JWT_SECRET` (recommended for non-dev)
    - `MONGO_URI` (optional; if unset, persistent fallback is used)
    - `AUTO_SEED_TASKS` (optional, default disabled)
- Seed data assumptions:
    - Default seed is disabled unless `AUTO_SEED_TASKS=true`
    - No personal or hardcoded demo account is auto-created
    - Test users are created through UI/Postman/terminal scripts

### D. Logging Confirmation
- Request logging confirmed:
    - File: `backend/logs/access.log`
    - Format includes: timestamp, method, URL, status, user tag, duration
- Authenticated user logging confirmed:
    - Unauthenticated requests log as `anonymous`
    - Authenticated requests include user context in the user tag
- Error logging confirmed:
    - File: `backend/logs/error.log`
    - Includes error context and stack trace when available

### E. Freeze Metadata
- Freeze date and time:
    - 2026-04-02 (final confirmation run)
- Branch name:

---

## Evidence Snapshot (Team 3)

[`unit_test/`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/tree/team3-dev-branch/A2/tests/unitTests):
- [`unit_test/jsonTest`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/tree/team3-dev-branch/A2/tests/unitTests/jsonTest)
- [`unit_test/normalTest`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/tree/team3-dev-branch/A2/tests/unitTests/normalTest)