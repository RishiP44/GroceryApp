# Frontend Testing Guide

This document outlines how to run and understand the automated tests for the Grocery Shopping List frontend.

## Overview

The frontend testing suite uses **Jest** with the **JSDOM** environment to simulate a browser environment in Node.js. This allows us to test UI logic, DOM manipulations, and API service interactions without needing a full browser or a running backend.

### Test Files
- `tests/api.test.js`: Tests for the `services/api.js` layer (API calls, token management).
- `tests/app.test.js`: Tests for the `app.js` logic (routing, event handling, DOM updates).

---

## Prerequisites

Before running the tests, ensure you have:
1. **Node.js** installed (v16.x or higher recommended).
2. Project dependencies installed.

If you don't have `jest` and `jest-environment-jsdom` installed in your `node_modules`, you can install them using:
```bash
npm install --save-dev jest jest-environment-jsdom
```

---

## How to Run Tests

### Run All Frontend Tests
From the root of the project, execute:
```bash
npm run test:frontend
```

This runs the following command internally:
`node --experimental-vm-modules node_modules/jest/bin/jest.js frontend/tests --env=jsdom --no-cache`

> [!NOTE]
> The `--experimental-vm-modules` flag is required because the project uses ES Modules (`import`/`export`).

---

## Testing Strategy

### 1. API Service Testing (`api.test.js`)
These tests verify that the `ApiService` correctly:
- Mocks HTTP requests using `global.fetch`.
- Manages authentication tokens in `localStorage`.
- Handles success and error responses from the backend.

### 2. UI & App Logic Testing (`app.test.js`)
These tests focus on the main application logic:
- **Routing**: Verifies that the correct view (Auth, Main, or Empty) is displayed based on the user's authentication state.
- **Event Handling**: Simulates user interactions like clicking the "Add Task" button, submitting forms, and logging out.
- **DOM Updates**: Ensures the UI reflects the state correctly (e.g., items appearing in the list after being fetched).
- **Service Integration**: Uses mocked versions of `ApiService` to isolate UI logic from actual network requests.

---

## Adding New Tests

When adding new features, please add corresponding tests in the `tests/` directory:
1. Create a new `.test.js` file or add to existing ones.
2. Use `jest` globals and `expect` assertions.
3. If testing DOM logic, remember to mock the HTML structure in `beforeEach`.

```javascript
// Example: Testing a new utility function
import { myUtility } from '../services/utils.js';

describe('My Utility', () => {
    it('should do something correctly', () => {
        expect(myUtility(true)).toBe(true);
    });
});
```

---

## Troubleshooting

- **"jest-environment-jsdom" not found**: Ensure it's installed as a dev dependency.
- **ESM Error**: Make sure you are using the `test:frontend` script which includes the `--experimental-vm-modules` flag.
- **Stale Tests**: If tests behave unpredictably, try running with the `--no-cache` flag (already included in the npm script).
