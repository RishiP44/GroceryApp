# Functional Test Plan (Team 3)

Owner: Team 3
Date: 2026-04-02
Scope: Assignment 2 PoC functional verification (excluding Team 4 performance scope)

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
| H-14 | Items | User A reads list after delete | 200 + deleted item absent |
| H-15 | Ownership | User B creates own item | 201 + item owned by User B |
| H-16 | Ownership | User B reads own list only | 200 + does not include User A items |
| H-17 | Query | GET /api/items?purchased=1 after toggle | 200 + only purchased=true |
| H-18 | Query | GET /api/items?purchased=0 | 200 + only purchased=false |
| H-19 | Logging | access.log records each request line | log entry exists |
| H-20 | Logging | no unexpected error during happy flow | error.log has no new critical stack for flow |

### 7.2 Resilience Tests (Negative and Stress Conditions)

| ID | Area | Test Case | Expected Result |
|---|---|---|---|
| R-01 | Auth | Missing Authorization header on GET /api/items | 401 |
| R-02 | Auth | Invalid Bearer token format | 401 |
| R-03 | Auth | Expired/invalid token | 401 |
| R-04 | Auth | Login with wrong password | 401 |
| R-05 | Auth | Login with unknown email | 401 |
| R-06 | Auth | Register duplicate email | 409 |
| R-07 | Auth | Register with missing name | 400 |
| R-08 | Auth | Register with invalid/empty email | 400 |
| R-09 | Auth | Register with short password (<6) | 400 |
| R-10 | Items | Create item without name | 400 |
| R-11 | Items | Create item with quantity=0 | 400 |
| R-12 | Items | Create item with negative quantity | 400 |
| R-13 | Items | Create item with non-integer quantity | 400 |
| R-14 | Items | Update item with invalid quantity | 400 |
| R-15 | Items | Update item with invalid purchased value | 400 |
| R-16 | Ownership | User B tries PUT on User A item | 403 |
| R-17 | Ownership | User B tries DELETE on User A item | 403 |
| R-18 | Items | Get item with unknown but valid id | 404 |
| R-19 | Items | Get item with malformed id | 500 or handled error response + log entry |
| R-20 | Items | Delete same item twice | first 204, second 404 |
| R-21 | Query | Send unsupported purchased query value | 200 with default filter behavior |
| R-22 | Traffic Sanity | Run ownership collection with multiple iterations (5-10) | no failed assertions |
| R-23 | Traffic Sanity | Rapid repeat GET /api/items requests (20-50) | stable 200/401 behavior, no crash |
| R-24 | Traffic Sanity | Rapid mixed create/update/delete sequence | no server crash, expected status codes |
| R-25 | Logging | Verify errors from rainy tests are written to error.log | matching error entries present |

### 7.3 Coverage Notes
- Team 3 owns functional resilience tests and traffic sanity checks.
- Team 4 owns formal performance benchmarking and load metrics baselines.
- For Sprint 4 acceptance, execute all Positive tests and all critical Resilience tests (R-01 to R-20) at minimum.

### 7.4 Risk-Based Scenarios (What-If Analysis)

These scenarios are appropriate for this assignment because they validate real user frustration cases where one step works but the next step fails.

| ID | What-if Situation | Why It Matters | How to Test | Expected Result | Priority |
|---|---|---|---|---|---|
| W-01 | User can register but cannot login right after | Detect password hashing/token mismatch risk | Register new user, then login with same credentials | Login returns 200 + token | Required |
| W-02 | User can login but cannot access /api/auth/me | Validates protected route auth pipeline | Login, then call /api/auth/me with token | 200 + current user | Required |
| W-03 | User can login but cannot create item | Catches token not being sent from client | Login then POST /api/items with same token | 201 created | Required |
| W-04 | User can create item but cannot read own list | Detects ownership/filtering regressions | POST item then GET /api/items | New item appears in list | Required |
| W-05 | User can read but cannot update own item | Detects permission or payload validation mismatch | PUT own item with valid payload | 200 updated | Required |
| W-06 | User can update but cannot delete own item | Detects route/ownership inconsistency | DELETE same own item | 204 success | Required |
| W-07 | User A logs in, but sees User B data | Detects data leakage between users | Create data for A and B, compare GET lists | Isolation preserved | Required |
| W-08 | Token works for login session but fails after app restart | Detects unstable JWT secret/config changes | Login, restart server, reuse token | Either still valid or clean 401 with re-login path | Good-to-have |
| W-09 | User sends malformed item id and server crashes | Detects robustness in invalid-id handling | GET/PUT/DELETE with malformed id | Handled error response, server remains alive | Required |
| W-10 | Frontend or Postman misses Authorization header after login | Common integration failure path | Run protected request without header post-login | 401 with clear message | Required |
| W-11 | Duplicate registration gives unclear behavior | Ensures predictable API contract | Register same email twice | 409 deterministic response | Required |
| W-12 | Under quick repeated requests, auth starts failing randomly | Early signal for stability problems | Run 20-50 rapid protected requests | Stable status codes, no random failures | Good-to-have |

Execution guidance:
- Include W-01 to W-07 and W-09 to W-11 in Team 3 minimum completion.
- Execute W-08 and W-12 if time permits; they are useful for robustness evidence but not strict blockers.

### 7.5 Execution Checklist Table (Professional QA Format)

Use this table format during execution reporting to track run outcomes and evidence links.

| Checklist ID | Scenario Group | Preconditions | Steps Summary | Expected Result | Actual Result | Status | Severity (if Fail) | Evidence Ref |
|---|---|---|---|---|---|---|---|---|
| C-01 | Positive Tests (H-01 to H-06) | Server running, base URL configured | Execute auth + health happy path | 200/201 responses with valid payloads | Completed in Sprint 4 | Pass | N/A | tests/unitTests/S4-Team3-Unit-01-SmokePass.png |
| C-02 | Positive Tests (H-07 to H-18) | Valid Bearer token | Execute CRUD + query happy path | Correct create/read/update/delete behavior | Completed in Sprint 4 | Pass | N/A | tests/unitTests/jsonTest/S4-Postman-AddItem-UserA.png |
| C-03 | Resilience Tests (R-01 to R-09) | Valid and invalid auth payloads prepared | Execute auth negative scenarios | 400/401/409 as designed | Completed in Sprint 4 | Pass | N/A | tests/unitTests/jsonTest/S4-Postman-MissingAuth.png |
| C-04 | Resilience Tests (R-10 to R-20) | Test item IDs available | Execute validation + ownership negatives | 400/403/404 and stable behavior | Completed in Sprint 4 | Pass | N/A | tests/unitTests/jsonTest/S4-Postman-UserBaddItemToUserA.png |
| C-05 | Risk-Based Scenarios (W-01 to W-07, W-09 to W-11) | Two users and token flow ready | Execute cross-step what-if checks | No auth/ownership regression | Planned and partially evidenced | In Progress | N/A | tests/PostmanOwnershipTests.collection.json |
| C-06 | Risk-Based/Traffic Sanity (W-08, W-12, R-22 to R-24) | Iteration settings ready in runner | Execute repeat and rapid-request checks | No crash, stable status behavior | Pending optional run | Not Run | N/A | N/A |

## 8. Test Data
- Scripted account emails:
  - Ma@Team3R.com
  - Ma@Team3L.com
- Password: 123456
- Sample item: Smoke Item / quantity 1 / category Test

## 9. Evidence Sources
- tests/api-smoke.ps1 output
- tests/PostmanOwnershipTests.collection.json run results
- backend/logs/access.log tail
- backend/logs/error.log tail

## 10. Risks and Notes
- Re-running with same emails can cause duplicate-register conflicts; script handles this by fallback login.
- Contract wrapper mismatch (direct array vs success/data wrapper) remains a cross-team contract acknowledgement item.
