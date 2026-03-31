# TODO (Backend Team 1 & 2)

## Setup
- Run `npm init -y` inside the `backend/` directory to generate `package.json`.
- Install necessary dependencies (`express`, `sqlite3`, `cors`).
- Create project folder structure (`backend/routes/`, `backend/controllers/`, `backend/models/`, `backend/database/`).
- Create the entry point `server.js` and initialize a basic Express application.

## Core Development
- Initialize the SQLite database connection in `database/db.js`.
- Write a bootstrap script in `database/db.js` to create the `items` table if it doesn't already exist (Fields: `id`, `name`, `quantity`, `category`, `purchased` boolean).
- Create `models/itemModel.js` and implement database abstraction functions (`getAllItems`, `insertItem`, `updateItem`, `togglePurchasedStatus`, `deleteItemById`).
- Create `controllers/itemController.js` to process incoming request data, enforce business logic, and construct structured JSON responses.
- Ensure all controllers construct responses strictly in the format: `{ "success": true/false, "data": {...}, "error": "..." }`.
- Create `routes/itemRoutes.js` and connect HTTP methods to the matching controller functions (`GET /api/items`, `POST /api/items`, `PUT /api/items/:id`, `PATCH /api/items/:id/toggle`, `DELETE /api/items/:id`).
- Register `itemRoutes.js` inside `server.js` using the `/api` route prefix.

## Integration
- Add CORS middleware in `server.js` so that the frontend can successfully communicate with the backend.
- Add express JSON body-parsing middleware in `server.js` to parse incoming JSON payloads.
- Start the server and manually verify that every endpoint functions as expected using tools like Postman or cURL.

## Testing / Validation
- Validate `GET /api/items` returns an empty array initially, and a populated array after insertion.
- Validate `POST /api/items` catches missing required fields (e.g., name missing) and properly returns a `400 Bad Request` with `{ "success": false, "error": "..." }`.
- Validate `PUT /api/items/:id` and `PATCH /api/items/:id/toggle` accurately modify the designated database record.
- Validate `DELETE /api/items/:id` removes the correct record from the database.
- Address any unhandled promise rejections or unsafe raw queries.

## Finalization
- Remove any hardcoded values or mock data from controllers and models.
- Abstract any repetitive logic (like error handling format) into helper functions.
- Review error-handling to guarantee sensitive SQL database errors are never directly leaked in the JSON response payload.
- Ensure the server runs smoothly on Node.js v18+ without deprecation warnings.
