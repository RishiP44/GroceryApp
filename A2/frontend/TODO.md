# TODO (Frontend Team 1 & 2)

## --- Phase 1: Assignment 2 (PoC) ---

Status Snapshot (2026-04-05)
- Phase 1 frontend scope: Completed
- Remaining items under Phase 2 are future backlog

### Setup
- Done: auth UI and flow integrated in `frontend/index.html` + `frontend/app.js`.
- Done: bearer token handling integrated in `frontend/services/api.js`.

### Core Development
- Done: login/register forms implemented.
- Done: login/register API integration implemented.
- Done: token persisted in `localStorage`.
- Done: logout flow implemented.
- Done: auth gate applied so app view is hidden without valid authentication.

### Integration
- Done: auth header attached to protected item requests.
- Done: auth failure handling implemented.
- Done: ownership isolation behavior verified in Team 3 test evidence.

### Testing / Validation
- Done: full user journey validated.
- Done: cross-user isolation validated.
- Done: user-facing auth error messaging present in auth view.

### Documentation & Demo (All Teams)
- Done: README includes frontend usage flow.
- Not-Feasible (time/scope): dedicated screenshot pack was not added to repo; equivalent demo evidence provided through test docs and Postman collection.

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
