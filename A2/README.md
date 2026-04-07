# Grocery Shopping List App

This is a beginner-friendly grocery list web app.

You can use it in three ways:
- Browser UI for normal use
- Terminal for API testing
- Postman for direct API testing

The app supports user registration, login, and item ownership so each user only manages their own grocery items.

## Assignment 2 Deliverables (By Team)

This section maps Assignment 2 requirements to repository evidence.

- Team 1/2 (Backend + Auth + Ownership)
  - `backend/models/User.js`
  - `backend/models/Task.js`
  - `backend/middleware/authRequired.js`
  - `backend/middleware/requestLogger.js`
  - `backend/config/database.js`
  - `backend/server.js`
- Team 3 (Functional Testing)
  - `tests/Functional_Test_Plan.md`
  - `tests/Functional_Test_Execution_Evidence.md`
  - `tests/api-smoke.ps1`
  - `tests/PostmanOwnershipTests.collection.json`
- Team 4 (Performance Testing)
  - `performance/PerformanceTestPlan.md`
  - `performance/README.md`
  - `performance/Scripts/login-load.js`
  - `performance/Scripts/get-items-load.js`
  - `performance/Scripts/post-items-load.js`
  - `performance/Results/login-summary.json`
  - `performance/Results/get-items-summary.json`
  - `performance/Results/post-items-summary.json`

## What You Need Before Starting

- Node.js installed
- PowerShell or another terminal
- A browser like Chrome or Edge
- Postman if you want to test APIs without the terminal

## Project Files You Will Use

- [backend/server.js](backend/server.js) - backend server and API
- [frontend/index.html](frontend/index.html) - browser UI
- [frontend/app.js](frontend/app.js) - frontend behavior
- [tests/UiTesting.md](tests/UiTesting.md) - browser testing instructions
- [tests/TerminalTesting.md](tests/TerminalTesting.md) - terminal testing instructions
- [tests/PostmanTesting.md](tests/PostmanTesting.md) - Postman testing instructions
- [tests/Functional_Test_Plan.md](tests/Functional_Test_Plan.md) - functional test plan
- [tests/Functional_Test_Execution_Evidence.md](tests/Functional_Test_Execution_Evidence.md) - execution evidence

## Quick Start for Beginners

If you are new, follow these steps exactly.

### 1. Open the project folder

Open the folder that contains this README in VS Code or File Explorer.

### 2. Install the dependencies

Open a terminal in the project folder and run:

```powershell
npm install
```

### 3. Start the app

Run this in the terminal:

```powershell
npm run dev
```

Leave this terminal open. It runs the backend and serves the browser UI.

### 4. Open the browser

Go to:

```text
http://localhost:3000
```

If the page loads, the app is running.

## How to Use the App

1. Open the browser UI.
2. Register a new account.
3. Log in with that account.
4. Add grocery items.
5. Edit or delete items.
6. Refresh the page to confirm your session behaves correctly.

## Testing Options

### Browser UI Testing

Use the browser when you want to check the visual app.

See:
- [tests/UiTesting.md](tests/UiTesting.md)

### Terminal API Testing

Use the terminal when you want to test the backend directly.

Run:

```powershell
npm run test:api
```

See:
- [tests/TerminalTesting.md](tests/TerminalTesting.md)

### Postman API Testing

Use Postman when you want to send API requests with headers like Bearer tokens.

See:
- [tests/PostmanTesting.md](tests/PostmanTesting.md)
- [tests/PostmanOwnershipTests.collection.json](tests/PostmanOwnershipTests.collection.json)

## Environment Settings

You usually do not need to create anything to get started for local development.

If you want a `.env` file, these are the useful settings:

```env
PORT=3000
JWT_SECRET=your_secret_key
MONGO_URI=mongodb://127.0.0.1:27017/groceryapp
```

If `MONGO_URI` is not set, the app uses the built-in persistent Mongo fallback for local testing.

## API Examples

### Register

- Method: `POST`
- URL: `/api/auth/register`
- Body:

```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "password123"
}
```

### Login

- Method: `POST`
- URL: `/api/auth/login`
- Body:

```json
{
  "email": "alice@example.com",
  "password": "password123"
}
```

### Get My Items

- Method: `GET`
- URL: `/api/items`
- Header:

```text
Authorization: Bearer <token>
```

### Create Item

- Method: `POST`
- URL: `/api/items`
- Header:

```text
Authorization: Bearer <token>
```

- Body:

```json
{
  "name": "Milk",
  "quantity": 2,
  "category": "Dairy"
}
```

### Update Item

- Method: `PUT`
- URL: `/api/items/:id`
- Header:

```text
Authorization: Bearer <token>
```

- Body:

```json
{
  "name": "Milk",
  "quantity": 3,
  "category": "Dairy",
  "purchased": true
}
```

### Delete Item

- Method: `DELETE`
- URL: `/api/items/:id`
- Header:

```text
Authorization: Bearer <token>
```

## Logging

The app writes logs to these files:
- `backend/logs/access.log`
- `backend/logs/error.log`

Access logs include:
- timestamp
- method
- URL
- status
- authenticated user if available

## Troubleshooting

If the app does not start:

1. Make sure you ran `npm install`.
2. Make sure no other app is already using port 3000.
3. Stop the terminal with `Ctrl + C` and run `npm run dev` again.

If the browser shows an error:

1. Check the terminal output.
2. Check `backend/logs/error.log`.
3. Use Postman or the terminal tests to verify the API.

If Postman gives `Missing or invalid Authorization header`:

1. Run login first.
2. Copy the token.
3. Put it in the `Authorization` header as `Bearer <token>`.

## Team Notes

This project includes:
- MongoDB + Mongoose models
- JWT authentication
- Ownership enforcement
- Logging middleware
- Functional test assets for Team 3

Team 4 performance testing is documented elsewhere and is not part of the beginner runbook above.

## Demo Evidence

- Functional smoke execution output: `tests/Functional_Test_Execution_Evidence.md`
- Ownership test collection: `tests/PostmanOwnershipTests.collection.json`
- Access and error logs: `backend/logs/access.log`, `backend/logs/error.log`
- Performance results: `performance/Results/*.json`

## Performance Summary (Team 4)

- `GET /api/items`: stable and successful under configured read load.
- `POST /api/items`: stable and successful under configured write load.
- `POST /api/auth/login`: identified as main bottleneck under high concurrency.
- Recommendations are documented in `performance/README.md` and `performance/PerformanceTestPlan.md`.
