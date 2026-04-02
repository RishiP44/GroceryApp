# Team 3 Confirmation Checklist for Team 1 and Team 2

Use this checklist in your sync call to lock Step 1 quickly.

## A. Endpoint Confirmation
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

## B. Auth and Ownership Confirmation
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

## C. Data and Environment Confirmation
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

## D. Logging Confirmation
- Request logging confirmed:
	- File: `backend/logs/access.log`
	- Format includes: timestamp, method, URL, status, user tag, duration
- Authenticated user logging confirmed:
	- Unauthenticated requests log as `anonymous`
	- Authenticated requests include user context in the user tag
- Error logging confirmed:
	- File: `backend/logs/error.log`
	- Includes error context and stack trace when available

## E. Freeze Metadata
- Freeze date and time:
	- 2026-04-02 (final confirmation run)
- Branch name:
	- `team3-dev-branch`
- Commit SHA:
	- `5038748`
- Known limitations:
	- If fallback database mode is used, behavior depends on local runtime binary; use `MONGO_URI` for production-like setup
	- API contract wrapper mismatch remains a contract decision (`data` wrapper vs direct array)
- Tasks tagged Not-Feasible:
	- None at this time

## F. Agile Tracking
- Open blockers:
	- None currently blocking Team 3 test execution
- Owner per blocker:
	- N/A
- ETA per blocker:
	- N/A
- Escalation path:
	- Team 1/2 API owner -> Team lead -> Course instructor (if contract mismatch remains unresolved)
