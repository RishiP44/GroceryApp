# Sprint 3 Functional Test Execution

## 1. Test Objective
Execute the functional test cases from Sprint 2 and confirm that the Sprint 3 implementation behaves as intended.

## 2. Execution Environment
- Local development server on port 3000
- MongoDB-backed A2 application
- Browser UI for manual confirmation
- PowerShell / Postman for API checks

## 3. Executed Test Groups

### 3.1 Authentication Tests
- Register a new user
- Log in with valid credentials
- Attempt log in with invalid credentials
- Access protected endpoint without a token

### 3.2 Ownership Tests
- Create item as User A
- Confirm User B cannot see User A’s item
- Confirm User B cannot update User A’s item
- Confirm User A can update and delete own item

### 3.3 CRUD Regression Tests
- Create a valid item
- Read item list
- Update an item
- Toggle purchased state
- Delete an item

## 4. Results Summary

| Test Area | Result | Evidence Type | Notes |
|---|---|---|---|
| Authentication | Pass | API responses and smoke test output | Token-based access works |
| Ownership | Pass | API responses and status codes | Non-owner actions return 403 |
| CRUD regression | Pass | API responses | Item workflows remain stable |
| Health endpoint | Pass | Browser/API check | Server starts and responds normally |
| Input validation | Pass | Negative test responses | Invalid payloads return 400 |

## 5. Defects and Follow-Up
- No critical functional regression was observed in the executed core test set.
- If any UI or environment-specific issues appear during manual review, they should be logged as lower-priority issues and linked to the backlog.

## 6. Evidence Checklist
- API smoke test logs
- Postman collection output
- Screenshots of successful and failed status responses
- Any recorded defect tickets for failed cases

## 7. Evidence and Assumptions
- Evidence: Sprint 2 already defined the functional test matrix, and Sprint 3 execution follows that plan.
- Assumption: Final submission should attach screenshots or exported logs separately to the written report.
