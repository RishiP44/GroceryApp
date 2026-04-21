# Frontend Overview

## Purpose
This frontend is a simple, modular web client built with vanilla JavaScript, HTML, and CSS. It provides a user interface for interacting with the backend API, allowing users to register, log in, and manage tasks securely and efficiently.

## Architecture & Flow

1. **Entry Point: `index.html`**
   - Loads the main UI structure
   - Links to JavaScript and CSS files

2. **Main Logic: `app.js`**
   - Handles UI events (form submissions, button clicks)
   - Manages user authentication state (login/logout)
   - Renders tasks and user information dynamically
   - Coordinates API calls via the services layer

3. **API Services: `services/api.js`**
   - Provides functions to interact with backend endpoints (login, register, CRUD for tasks)
   - Handles HTTP requests and responses
   - Manages authentication tokens in local storage

4. **Styling: `styles/main.css`**
   - Defines the visual appearance and layout of the application
   - Ensures responsive and user-friendly design

5. **Frontend Tests: `tests/`**
   - Contains automated tests for UI logic and API integration
   - Ensures frontend reliability and correctness

## Request Flow Example

1. **User interacts with UI** (e.g., submits login form)
2. **app.js** captures the event and calls the appropriate function in `api.js`
3. **api.js** sends an HTTP request to the backend
4. **Backend** processes the request and returns a response
5. **app.js** updates the UI based on the response (e.g., displays tasks, error messages)
6. **main.css** ensures the UI remains visually consistent

## Key Features
- Clean, modular code structure
- Separation of concerns (UI, API, styling)
- Secure token management for authentication
- Automated frontend tests (see [Testing Guide](./TESTING.md))
- Responsive and accessible design

---

For API details and backend setup, see the main project README or API contract documentation.
For details on running and writing tests, refer to the [Frontend Testing Guide](./TESTING.md).

