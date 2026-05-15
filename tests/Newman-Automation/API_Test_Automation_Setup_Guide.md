# API Test Automation Setup Guide

## Overview
This guide explains how to set up and use Newman for automated API testing with our Postman collection. It documents the steps taken to enable consistent, automated API test execution for all team members.

---

## Prerequisites
- Node.js installed (https://nodejs.org/)
- Backend server running (see backend/server.js)

---

## Steps Completed

### 1. Installed Newman
Newman was added as a dev dependency to the project:
```
npm install --save-dev newman
```

### 2. Added npm Script for API Testing
A script was added to `package.json` (root project folder) to run the Postman collection using Newman:
```
"scripts": {
  ...existing scripts...
  "test:api": "newman run A2/tests/PostmanOwnershipTests.collection.json"
}
```

### 3. Running the API Tests
To execute the API tests:
1. Ensure the backend server is running (see below).
2. In the project root, run:
   ```
   npm run test:api
   ```

### 4. Backend Server Startup
Navigate to the backend directory and start the server:
```
cd A2/backend
node server.js
```


## Troubleshooting
- If tests fail, ensure the backend server is running and accessible.
- Check that the Postman collection path is correct: `A2/tests/PostmanOwnershipTests.collection.json`.
- If Newman is not found, reinstall with `npm install --save-dev newman`.

---

## Notes

- All team members should use `npm run test:api` for consistent API test execution.


