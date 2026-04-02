# TODO (Frontend Team 1 & 2)

## --- Phase 1: Assignment 2 (PoC) ---

### Setup
- Prepare the `frontend/` directory for authentication forms (Login and Registration).
- Ensure `services/api.js` is updated to accept and attach a Bearer Token to outgoing requests.

### Core Development
- Build UI components/forms in `index.html` (or separate pages) for User Registration (Username, Password).
- Build UI components/forms for User Login (Username, Password).
- Wire up the Login form to call `POST /api/auth/login`. On success, securely store the JWT token (e.g., in `localStorage` or `sessionStorage`).
- Wire up the Registration form to call `POST /api/auth/register`.
- Create a "Logout" button that clears the token and returns the user to the login view.
- Modify the main Grocery App view to be hidden by default, only showing up when a valid JWT token is present.

### Integration
- Update `services/api.js` to include the `Authorization: Bearer <token>` header on all requests to `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` `/api/items`.
- Handle `401 Unauthorized` or `403 Forbidden` API responses gracefully by alerting the user and redirecting them back to the login screen.
- Verify through UI interaction that User A cannot see User B's items.

### Testing / Validation
- Test the full user journey: Register a new account, log in, create a grocery item, edit it, and log out.
- Log in as a completely different user and verify the grocery list is empty upon initial login.
- Provide visually clear error messages in the UI for invalid logins or unauthorized actions.

### Documentation & Demo (All Teams)
- Update README documentation outlining how to access the frontend, register, and use the application.
- Provide step-by-step UI screenshots as demo evidence showing functional registration, login, and private lists.

## --- Phase 2: Final Project ---

### Advanced UI Functionality
- **Batch Add Feature:** Wire the "Common Essentials" bento grid buttons (Farm Eggs, Fresh Kale, Sourdough Loaf) to trigger bulk requests to the new Backend Batch-Add endpoint.
- **Dynamic Filtering:** Wire the bottom navigation tabs (All Items, To Buy, Purchased) to update state efficiently. When clicked, call `GET /api/items?purchased=true/false` to reload the list dynamically.
- **Robust State Management:** Add visual "Loading" spinners inside `index.html` during network requests to prevent UI freezing.

### Edge Case Polish & Accessibility
- Ensure smooth CSS animated transitions between the Welcome empty state and Main list state.
- Add WCAG accessibility ARIA tags to all modal pop-ups and forms. 
- Implement responsive design checks ensuring the layout scales perfectly for mobile versus desktop.

### Deployment & CI/CD Support
- Finalize the frontend codebase for deployment to a static hosting provider (e.g., Vercel, Netlify, or GitHub Pages).
- Ensure environments variables dynamically point to the correct Backend API URL depending on `localhost` vs `production`.
