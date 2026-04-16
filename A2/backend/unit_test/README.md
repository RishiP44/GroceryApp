# Unit Tests for Grocery App Backend

This folder contains 5 comprehensive unit tests for the backend and database functionality.

## Test Files

### 1. **User.test.js**
Tests the User model with MongoDB validation:
- ✅ Creates a user with valid data
- ✅ Trims whitespace from email
- ✅ Converts email to lowercase
- ✅ Enforces unique email constraint
- ✅ Requires name, email, and passwordHash fields

### 2. **Task.test.js**
Tests the Task model for grocery items:
- ✅ Creates a task with valid data
- ✅ Sets default quantity to 1
- ✅ Sets default category to "Other"
- ✅ Sets purchased status to false by default
- ✅ Rejects negative or zero quantity

### 3. **auth.test.js**
Tests authentication utility functions:
- ✅ Builds correct auth payload from user object
- ✅ Creates valid JWT tokens
- ✅ Includes expiration in token
- ✅ Throws error with invalid JWT secret
- ✅ Creates different tokens for different users

### 4. **asyncHandler.test.js**
Tests the async middleware error handler:
- ✅ Executes handler successfully
- ✅ Catches errors and passes to next middleware
- ✅ Handles async handlers that reject
- ✅ Handles successful async operations
- ✅ Doesn't call next when handler succeeds

### 5. **database.test.js**
Tests database integration and operations:
- ✅ Creates user with hashed password
- ✅ Finds user by email
- ✅ Associates tasks with user and retrieves them
- ✅ Updates task purchased status
- ✅ Deletes tasks from database

## Prerequisites

Install all dependencies:
```bash
npm install
```

This will install:
- **Jest** - Testing framework
- **@jest/globals** - Global Jest utilities for ES modules
- **MongoDB Memory Server** - In-memory MongoDB for isolated testing (no external DB needed)
- **Mongoose** - MongoDB ODM for data validation
- **bcryptjs** - Password hashing verification

## Running Tests

From the project root directory:

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode (re-runs on file changes)
```bash
npm run test:watch
```

### Run Tests with Coverage Report
```bash
npm run test:coverage
```

### Run Specific Test File
```bash
node --experimental-vm-modules node_modules/jest/bin/jest.js backend/unit_test/User.test.js
```

## How It Works

- Tests use `mongodb-memory-server` for isolated database testing (no external MongoDB instance required)
- Each test suite cleans up after itself with `afterEach` hooks
- Tests are configured in `jest.config.js` for ES module support
- Tests follow the **AAA pattern**: Arrange, Act, Assert
- All tests run in Node.js environment without a browser

## Test Results

✅ **5/5 test suites passing**  
✅ **25/25 tests passing**

### Test Coverage

- AsyncHandler Middleware Tests (5 tests)
- Auth Utility Tests (5 tests)
- User Model Tests (5 tests)
- Task Model Tests (5 tests)
- Database Integration Tests (5 tests)

## Troubleshooting

### Tests won't run on Windows
If you encounter issues on Windows, make sure Node.js v16+ is installed:
```bash
node --version
```

### Port already in use errors
Each test runs in isolation with its own in-memory database. If tests fail, try:
```bash
npm test 2>&1 | more
```

### Need more verbose output
```bash
node --experimental-vm-modules node_modules/jest/bin/jest.js --verbose
```

## Configuration Files

- **jest.config.js** - Jest configuration for ES module support
- **package.json** - Test scripts and dependencies
- **.test.js files** - Actual test implementations

## Notes

- The `NODE_OPTIONS=--experimental-vm-modules` is automatically set in npm scripts
- Tests use a temporary in-memory MongoDB database that's destroyed after each test run
- No external services or databases need to be running
- Tests are completely isolated and can be run in parallel

## Adding New Tests

To add tests for new features:

1. Create a new `.test.js` file in this folder
2. Follow the same structure as existing tests
3. Use `beforeAll` and `afterAll` for database setup/teardown
4. Run `npm test` to execute all tests including your new ones

