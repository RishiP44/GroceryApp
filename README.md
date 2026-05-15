# Grocery Shopping List Application

## Overview
A full-stack web application for managing grocery shopping lists. Users can register, log in, and securely manage their grocery items with features like item categorization, quantity tracking, and purchase status. The system is designed for clarity, modularity, and ease of integration.

---

## Architecture
The application follows a 3-layer architecture:
- **Frontend (Presentation Layer):** User interface and client-side logic
- **Backend (Logic Layer):** API endpoints, business logic, and data validation
- **Database (Data Layer):** Persistent storage using MongoDB

**Typical Flow:**
User → Frontend → Backend API (JWT auth) → Database → Backend → Frontend → User

---

## Folder Structure & Key Components

- **frontend/** — User interface, API integration, and state management ([frontend/README.md](frontend/README.md))
- **backend/** — RESTful API, authentication, and business logic ([backend/README.md](backend/README.md))
- **tests/** — Unit, integration, and functional tests, test plans, and guides ([tests/README.md](tests/README.md))
- **performance/** — Load, spike, and endurance testing assets ([performance/README.md](performance/README.md))
- **data/** — Local MongoDB data files for development/testing
- **docs/** — System design, requirements, and planning documentation

---

## Core Features
- User registration and login with secure JWT authentication
- Add, edit, delete, and categorize grocery items
- Real-time UI updates after API actions
- Robust error handling and validation
- Automated and manual testing for quality assurance
- Performance testing to ensure scalability and reliability

---

## Getting Started
1. Make sure you have Node.js and MongoDB installed.
2. In a terminal, run:
   ```sh
   npm install
   npm run dev
   ```
   This will start the backend and serve the UI at [http://localhost:3000](http://localhost:3000).
3. Open your browser and go to [http://localhost:3000](http://localhost:3000).
4. Register, log in, and start managing your grocery items!

---

## API Overview
All API communication is JSON-based and protected routes require a JWT Bearer token.

Example endpoints:
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — User login
- `GET /api/items` — Retrieve user's grocery items
- `POST /api/items` — Add a new item
- `PUT /api/items/:id` — Update an item
- `DELETE /api/items/:id` — Delete an item

---

## Testing & Documentation

- For UI, terminal, and Postman testing instructions, see [tests/TESTING-GUIDE.md](tests/TESTING-GUIDE.md)
- For API smoke and automation tests, see [tests/api-smoke.ps1](tests/api-smoke.ps1) and [tests/PostmanOwnershipTests.collection.json](tests/PostmanOwnershipTests.collection.json)
- For performance testing, see [performance/README.md](performance/README.md)
- For detailed system design and requirements, see [docs/](docs/)

---

## Environment Settings

You usually do not need to create anything to get started for local development.

If you want a `.env` file, these are the useful settings:

```env
PORT=3000
JWT_SECRET=your_secret_key
MONGO_URI=mongodb://127.0.0.1:27017/groceryapp
```

If `MONGO_URI` is not set, the app uses the built-in persistent Mongo fallback for local testing.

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

---

## Technical Highlights

This project demonstrates:
- **Full-stack Integration:** Seamless communication between a Node.js backend and a modern frontend.
- **Security:** Implementation of JWT authentication and secure password hashing.
- **Scalability:** Optimized database models and API endpoints for performance.
- **Quality Assurance:** Comprehensive test suites covering unit, integration, and performance metrics.

## License
This project is for personal use and portfolio demonstration.