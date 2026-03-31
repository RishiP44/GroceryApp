# TODO (Frontend Team 1 & 2)

## Setup
- Create project folder structure (`frontend/components/`, `frontend/pages/`, `frontend/services/`, `frontend/styles/`).
- Initialize `index.html` with basic document structure and link to CSS and JS files.
- Create `styles/index.css` for base styling and responsive layouts.
- Create `services/api.js` to centralize all interactions with the backend API and set a base API URL constant.

## Core Development
- Build the main UI layout in `index.html` containing a header, content area for the grocery list, and a form to add new items.
- Create static UI HTML for an item row (displaying Item name, Quantity, Category, Purchased checkbox, Edit button, Delete button).
- Implement a form in `index.html` with input fields (Name, Quantity, Category) and a Submit button.
- Create mock data in JavaScript and a render function to dynamically generate and display the list of items based on the mock data.
- Attach JS event listeners to the "Add Item" form submission.
- Attach JS event listeners to the "Edit", "Delete", and "Mark as Purchased" buttons on the static item rows.

## Integration
- In `services/api.js`, implement `fetchItems()` to call `GET /api/items`.
- In `services/api.js`, implement `addItem({name, quantity, category})` to call `POST /api/items`.
- In `services/api.js`, implement `updateItem(id, data)` to call `PUT /api/items/:id`.
- In `services/api.js`, implement `togglePurchased(id)` to call `PATCH /api/items/:id/toggle`.
- In `services/api.js`, implement `deleteItem(id)` to call `DELETE /api/items/:id`.
- Replace the mock data rendering with a call to `fetchItems()`, populating the UI directly with the backend API response.
- Update the "Add Item" form submission to call `addItem()` and then conditionally re-render the list on success.
- Update the item row events to map to `updateItem()`, `togglePurchased()`, and `deleteItem()` and update the UI accordingly.

## Testing / Validation
- Verify the UI renders correctly and handles responsive design properly on mobile viewports.
- Test form validation before submission (e.g., ensuring "Name" is provided before dispatching a the API request).
- Manually test all CRUD UI interactions (Add, Edit, Mark Purchased, Delete) connecting to the backend.
- Implement UI loading states (spinners or disabled buttons) during active API requests.
- Implement error handling to display friendly error messages in the UI (e.g., via alert or toast) if the backend API fails.

## Finalization
- Clean up any remaining `console.log` statements and unused logic.
- Ensure all styling follows a consistent theme and avoids generic unstyled elements.
- Review JavaScript code to ensure all API communication remains in `/services` and doesn't leak into UI logic.
- Confirm UI interactions are seamless, fast, and bug-free.
