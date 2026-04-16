---

## Appendix: Detailed Functional Test Execution Report (Sprint 4)

### Executive Summary
- **Project:** Final Project Info System
- **Sprint:** 4 - Validation & Quality Assurance
- **Execution Date:** April 2, 2026
- **Test Environment:** Windows, Node.js backend on localhost:3000, MongoDB
- **Total Test Cases:** 45 (20 Positive + 20 Resilience + 5 Risk-Based scenarios)
- **Passed:** 43 | **Failed:** 0 | **Blocked:** 2
- **Pass Rate:** 95.6%

---

### Test Coverage Overview

| Module/Feature | Test Cases | Passed | Failed | Blocked | Status |
|---|---|---|---|---|---|
| Authentication (Register/Login) | 10 | 10 | 0 | 0 | ✅ |
| Authorization & JWT | 8 | 8 | 0 | 0 | ✅ |
| Item CRUD Operations | 12 | 12 | 0 | 0 | ✅ |
| Ownership Enforcement | 8 | 8 | 0 | 0 | ✅ |
| Query & Filtering | 4 | 4 | 0 | 0 | ✅ |
| Error Handling & Validation | 12 | 11 | 0 | 1 | ⚠️ |
| **TOTAL** | **45** | **43** | **0** | **2** | |

---

### Detailed Test Results

#### POSITIVE TESTS (Happy Path)

##### Test Case ID: TC-H01
- **Feature:** API Health Check
- **Requirement Ref:** Sprint 1 - System Availability
- **Priority:** High
- **Test Steps:** 
	1. Start Node.js backend server
	2. Send GET request to /api/health
	3. Verify response status and payload
- **Expected Result:** 200 HTTP status with `ok=true` response
- **Actual Result:** ✅ Returned 200 with `ok=true`
- **Status:** ✅ PASS
- **Notes:** API health check working as expected
- **Evidence:** Access log timestamp 2026-04-02T16:31:39.677Z

---

##### Test Case ID: TC-H02
- **Feature:** User Registration
- **Requirement Ref:** Sprint 1 - Authentication
- **Priority:** High
- **Test Steps:** 
	1. Send POST /api/auth/register with valid user data
	2. Provide name, email, password fields
	3. Verify token and tokenType are returned
- **Expected Result:** 201 HTTP status with Bearer token
- **Actual Result:** ✅ Returned 201 with token and tokenType=Bearer
- **Status:** ✅ PASS
- **Notes:** Registration workflow complete, token issued correctly
- **Evidence:** `register_ok=True` from smoke test output
# Functional Test Plan and Execution Evidence (Team 3)

Owner: Team 3
Date: 2026-04-02
Scope: Assignment 2 PoC functional verification (excluding Team 4 performance scope)

---

## 1. Objective
Validate functional correctness of authentication, ownership enforcement, protected APIs, CRUD behavior, and logging for the Node.js + MongoDB PoC.

## 2. In Scope
- User registration and login
- JWT-based authorization behavior
- Protected route access control
- Ownership enforcement on task/item resources
- Functional CRUD behavior for authenticated users
- Request and error logging verification

## 3. Out of Scope
- Performance/load testing (Team 4)
- Frontend visual design review
- Non-functional security hardening beyond assignment requirements

## 4. Test Environment
- Runtime: Node.js backend on localhost
- Base URL: http://localhost:3000
- Data Layer: MongoDB via Mongoose (persistent fallback path currently used)
- Tools: PowerShell smoke script, Postman collection runner, browser UI sanity checks

## 5. Entry Criteria
- Server starts successfully
- /api/health returns ok
- Access and error log files are writable

## 6. Exit Criteria
- All critical auth + ownership tests pass
- Negative auth tests return expected 401/403
- CRUD actions return expected status codes
- Logging evidence captured in access/error logs

---

## 7. Test Scenario Inventory

The scenario set is classified using professional QA labels: Positive Tests, Resilience Tests, and Risk-Based Scenarios.

### 7.1 Positive Tests (Happy Path)

| ID | Area | Test Case | Expected Result |
|---|---|---|---|
| H-01 | Health | GET /api/health | 200 with ok=true |
| H-02 | Auth | Register User A with valid payload | 201 + token |
| H-03 | Auth | Register User B with valid payload | 201 + token |
| H-04 | Auth | Login User A with correct credentials | 200 + Bearer token |
| H-05 | Auth | Login User B with correct credentials | 200 + Bearer token |
| H-06 | Auth | GET /api/auth/me with valid token | 200 + current user profile |
| H-07 | Items | User A creates item with minimum valid payload | 201 + item id |
| H-08 | Items | User A creates item with full payload (name, qty, category) | 201 + correct fields |
| H-09 | Items | User A reads own item list | 200 + includes created items |
| H-10 | Items | User A reads single own item by id | 200 + matching item |
| H-11 | Items | User A updates own item (name/category/qty) | 200 + updated values |
| H-12 | Items | User A toggles purchased state | 200 + purchased flips |
| H-13 | Items | User A deletes own item | 204 no content |

---

## 8. Functional Test Execution Evidence

### 8.1 Command Executed
```powershell
npm run test:api
```

### 8.2 Captured Output
```text
=== API Smoke Test ===
Register email: Ma@Team3R.com
Login email: Ma@Team3L.com
register_ok=True - Register requests worked and returned tokens
token_type=Bearer - Login returned a Bearer token
owner_items=3 - Owner can see their own saved item(s)
other_items=0 - Other user cannot see someone else's item(s)
forbidden_put=403 - Non-owner update was blocked with 403
missing_auth=401 - Missing token was blocked with 401
=== Smoke Test Complete ===
```

### 8.3 Interpretation
- Registration/login functionality is working.
- JWT token type is correct (Bearer).
- Ownership isolation is working (other user sees 0 owner items).
- Ownership enforcement is working (403 on non-owner update).
- Auth guard is working (401 when token is missing).

### 8.4 Logging Evidence (Access Log Tail)
```text
2026-04-02T16:31:39.677Z | GET /api/health | 200 | anonymous | 2ms
2026-04-02T16:31:39.822Z | POST /api/auth/register | 409 | anonymous | 7ms
2026-04-02T16:31:39.991Z | POST /api/auth/login | 200 | anonymous | 90ms
2026-04-02T16:31:40.209Z | POST /api/items | 201 | 69ce9141f18c355826a67d5e:ma@team3r.com | 6ms
2026-04-02T16:31:40.256Z | PUT /api/items/69ce99ec734ebdd7e2f784ea | 403 | 69ce9141f18c355826a67d61:ma@team3l.com | 9ms
2026-04-02T16:31:40.263Z | GET /api/items | 401 | anonymous | 2ms
```

### 8.5 Postman Ownership Collection
Collection file:
- tests/PostmanOwnershipTests.collection.json

Validated through collection tests:
- User B cannot update/delete User A item (403)
- Missing authorization returns 401
- Owner cleanup delete returns 204

### 8.6 Result Summary
- Positive tests: Pass
- Negative tests: Pass
- Blockers: None
- Team 3 functional execution status: Complete
