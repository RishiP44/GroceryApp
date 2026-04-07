# TODO (Backend Team 1 & 2)

## --- Phase 1: Assignment 2 (PoC) ---

Status Snapshot (2026-04-05)
- Phase 1 backend scope: Completed
- Remaining items in this file under Phase 2 are future backlog, not blockers for Assignment 2 submission

### Setup
- Done: dependency set migrated to Mongoose/JWT/bcrypt stack in `A2/package.json`.
- Done: structure standardized around `backend/models`, `backend/middleware`, `backend/config`, `backend/utils`.
- Done: MongoDB connection implemented in `backend/config/database.js`.

### User Management & Auth (Team 1/2)
- Done: User model implemented in `backend/models/User.js`.
- Done: Registration endpoint implemented in `POST /api/auth/register`.
- Done: Login endpoint implemented in `POST /api/auth/login`.
- Done: JWT protection middleware implemented as `backend/middleware/authRequired.js`.

### MongoDB Data Migration & Ownership (Team 1/2)
- Done: Task model implemented as `backend/models/Task.js` with `ownerUserId` ObjectId reference.
- Done: CRUD migrated to Mongoose in `backend/server.js` using `Task.find/create/save/deleteOne`.
- Done: ownership enforced on item read/update/delete routes by comparing `ownerUserId` with authenticated user id.

### Logging Mechanism (Team 1)
- Done: request logger implemented in `backend/middleware/requestLogger.js`.
- Done: error logger implemented to file in `backend/logs/error.log`.
- Done: middleware attached globally in `backend/server.js`.

### Integration
- Done: env-aware DB initialization implemented (`MONGO_URI` with fallback behavior).
- Done: flow verified through Team 3 smoke tests and evidence docs in `tests/`.

### Documentation & Demo (All Teams)
- Done: README updated with setup, auth endpoints, and API examples.
- Done: demo evidence captured via Postman collection and execution evidence docs in `tests/`.
- Note: optional UI screenshots can be attached during scrum review.

## --- Phase 2: Final Project ---

### Advanced API Engineering
- **Filtering Logic:** Implement query parameter parsing on `GET /api/items`. E.g., `?purchased=true` should specifically filter the queried items leveraging MongoDB query logic to avoid loading everything into memory.
- **Batch Processing:** Create a `POST /api/items/batch` endpoint. This allows the Frontend to insert an array of objects simultaneously, mapping each to the authenticated user cleanly.
- **Pagination Strategy:** Implement `.limit()` and `.skip()` logic so the Frontend doesn't crash if a user possesses over 100 groceries.

### Security, Stability & Deployment
- Implement **CORS configurations** properly in `server.js` preventing cross-origin exploits in production.
- Utilize security HTTP headers (e.g., the `helmet` package) to protect against basic web vulnerabilities.
- Connect the backend deployment pipeline to target services (e.g., Render or Heroku) integrating safely with Cloud Database Solutions like MongoDB Atlas.
- Handle CI/CD integration requests from Team 3 securely using mock environments.
