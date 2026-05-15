# Backend Overview

## Purpose
This backend is a Node.js/Express application that provides a RESTful API for task and user management, including authentication, authorization, and data persistence using MongoDB. It is designed to support a modern web application with secure, scalable, and maintainable server-side logic.

## Architecture & Flow

1. **Entry Point: `server.js`**
   - Initializes the Express app
   - Loads configuration and environment variables
   - Connects to MongoDB
   - Sets up middleware (logging, authentication, error handling)
   - Registers API routes
   - Starts the HTTP server

2. **Configuration: `config/`**
   - `appConfig.js`: Centralizes app settings (port, secrets, environment)
   - `database.js`: Handles MongoDB connection logic and fallback for dev/test

3. **Middleware: `middleware/`**
   - `authRequired.js`: Protects routes by verifying JWT tokens
   - `requestLogger.js`: Logs incoming requests and errors for auditing

4. **Models: `models/`**
   - `User.js`: Mongoose schema/model for user accounts (registration, login)
   - `Task.js`: Mongoose schema/model for tasks (CRUD operations, ownership)

5. **Utilities: `utils/`**
   - `auth.js`: JWT token creation, verification, and user extraction
   - `asyncHandler.js`: Simplifies async error handling in route controllers

6. **Logging: `logs/`**
   - Stores application and error logs for monitoring and debugging

7. **Unit Tests: `unit_test/`**
   - Contains automated tests for API endpoints, middleware, and models

## Request Flow Example

1. **Client sends request** (e.g., POST /api/tasks)
2. **RequestLogger middleware** logs the request
3. **AuthRequired middleware** checks JWT (if route is protected)
4. **Controller** processes the request using models and utils
5. **Database** operations via Mongoose models
6. **Response** sent to client; errors handled by asyncHandler
7. **Logs** written for request and errors

## Key Features
- Secure JWT authentication & authorization
- Modular, testable code structure
- Centralized configuration
- Robust error handling & logging
- Automated unit tests

---

For API details, see the main project README or API contract documentation.
