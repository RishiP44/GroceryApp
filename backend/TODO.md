# TODO (Backend Team 1 & 2)

## Setup
- Update `package.json`: Run `npm uninstall sqlite sqlite3` and `npm install mongoose dotenv jsonwebtoken bcryptjs`.
- Refactor project folder structure (`backend/routes/`, `backend/controllers/`, `backend/models/`, `backend/middleware/`, `backend/config/`).
- Create `config/db.js` and establish a MongoDB connection using Mongoose.

## User Management & Auth (Team 1/2)
- Create `models/User.js` with Mongoose (username, password, timestamps).
- Implement Registration (`POST /api/auth/register`) utilizing `bcryptjs` for secure password hashing.
- Implement Login (`POST /api/auth/login`) utilizing `jsonwebtoken` to return a sign-in token.
- Create `middleware/auth.js` to protect routes and extract user info from the `Authorization: Bearer <token>` header.

## MongoDB Data Migration & Ownership (Team 1/2)
- Recreate the Item model as `models/Item.js` (Acting as the assignment "Task"). Crucially, add a `user` ObjectId reference to enforce ownership.
- Migrate the SQLite logic in `server.js` to use `Item.find()`, `Item.create()`, etc.
- In `controllers/itemController.js`, enforce task ownership: A user can only fetch, update, or delete an item if the item's `user` field matches the authenticated user ID.

## Logging Mechanism (Team 1)
- Create `middleware/logger.js` to log: Timestamp, Method, URL, Status Code, and User Info (if authenticated).
- Implement an Error Logging mechanism (catch exceptions and write them to a structured file or a dedicated MongoDB `ErrorLogs` collection).
- Attach logging middleware globally in `server.js`.

## Integration
- Connect Mongoose initialization securely with environment variables inside `server.js`.
- Start the server and manually verify that user registration works, login issues a token, and items are isolated to the specific logged-in user.

## Documentation & Demo (All Teams)
- Update README documentation with exact steps needed to configure `.env` and start MongoDB.
- Document the new API endpoints (`/api/auth/*`) with examples.
- Capture demo evidence (Screenshots or a Postman collection export proving CRUD + Auth functionality) to be included in the repository.
