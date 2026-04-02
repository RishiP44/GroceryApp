# TODO (Backend Team 1 & 2)

## --- Phase 1: Assignment 2 (PoC) ---

### Setup
- Update `package.json`: Run `npm uninstall sqlite sqlite3` and `npm install mongoose dotenv jsonwebtoken bcryptjs`.
- Refactor project folder structure (`backend/routes/`, `backend/controllers/`, `backend/models/`, `backend/middleware/`, `backend/config/`).
- Create `config/db.js` and establish a MongoDB connection using Mongoose.

### User Management & Auth (Team 1/2)
- Create `models/User.js` with Mongoose (username, password, timestamps).
- Implement Registration (`POST /api/auth/register`) utilizing `bcryptjs` for secure password hashing.
- Implement Login (`POST /api/auth/login`) utilizing `jsonwebtoken` to return a sign-in token.
- Create `middleware/auth.js` to protect routes and extract user info from the `Authorization: Bearer <token>` header.

### MongoDB Data Migration & Ownership (Team 1/2)
- Recreate the Item model as `models/Item.js` (Acting as the assignment "Task"). Crucially, add a `user` ObjectId reference to enforce ownership.
- Migrate the SQLite logic in `server.js` to use `Item.find()`, `Item.create()`, etc.
- In `controllers/itemController.js`, enforce task ownership: A user can only fetch, update, or delete an item if the item's `user` field matches the authenticated user ID.

### Logging Mechanism (Team 1)
- Create `middleware/logger.js` to log: Timestamp, Method, URL, Status Code, and User Info (if authenticated).
- Implement an Error Logging mechanism (catch exceptions and write them to a structured file or a dedicated MongoDB `ErrorLogs` collection).
- Attach logging middleware globally in `server.js`.

### Integration
- Connect Mongoose initialization securely with environment variables inside `server.js`.
- Start the server and manually verify that user registration works, login issues a token, and items are isolated to the specific logged-in user.

### Documentation & Demo (All Teams)
- Update README documentation with exact steps needed to configure `.env` and start MongoDB.
- Document the new API endpoints (`/api/auth/*`) with examples.
- Capture demo evidence (Screenshots or a Postman collection export proving CRUD + Auth functionality) to be included in the repository.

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
