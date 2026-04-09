# Sprint 4 Unit/Functional Test Results

**Test Execution Date:** April 9, 2026  
**Team:** Team 3 (Testing)  
**Test Environment:** Node.js backend on localhost:3000  
**Database:** MongoDB persistent fallback at `data/mongodb-fallback`

---

## Test Execution Summary

**Overall Status:** ✅ ALL TESTS PASSED
- API smoke script executed successfully.
- Postman Ownership/Auth collection run completed with Passed 9, Failed 0, Errors 0.

---

## API Smoke Test Results

### Test Configuration
- Register Test Email: Ma@Team3R.com
- Login Test Email: Ma@Team3L.com
- Password: 123456
- Base URL: http://localhost:3000

### Test Results

| Test Case | Result | Details |
|-----------|--------|---------|
| **register_ok** | ✅ PASS | Register requests worked and returned tokens for both users |
| **token_type** | ✅ PASS | Login returned a Bearer token as expected |
| **owner_items** | ✅ PASS | Owner can see their own saved item(s) - Count: 1 |
| **other_items** | ✅ PASS | Other user cannot see someone else's item(s) - Count: 0 |
| **forbidden_put** | ✅ PASS | Non-owner update was blocked with 403 Forbidden |
| **missing_auth** | ✅ PASS | Missing token was blocked with 401 Unauthorized |

---

## Test Coverage

### ✅ Functional Areas Validated

1. **Authentication**
   - User registration successful
   - JWT token issuance working
   - Login token handling correct

2. **Authorization & Access Control**
   - Authenticated users can access protected routes
   - Unauthenticated requests return 401
   - Non-owner updates return 403 (ownership enforcement)

3. **CRUD Operations**
   - Item creation working (201)
   - Item read working with proper ownership filtering
   - Ownership rules enforced on updates/deletes

4. **Data Isolation**
   - User A sees only their own items
   - User B cannot see User A's items
   - Proper multi-user data segregation

5. **Happy vs Rainy Coverage Model**
   - Happy Tests and Rainy Tests are documented in `tests/Functional_Test_Plan.md` (Section 7).
   - Sprint 4 execution evidence covers core Happy flow and critical Rainy auth/ownership cases.

6. **Logging Verification**
   - `backend/logs/access.log` contains request evidence from the validation runs, including auth, item, ownership, and health checks.
   - `backend/logs/error.log` contains historical startup/runtime issues from earlier attempts, but no new critical error was introduced during the successful Sprint 4 validation cycle.

---

## Issues Found

**None** - All tests passed without errors or bugs.

---

## Next Steps (Team 3)

- [x] Run functional test cases from `Functional_Test_Plan.md` with Postman collection
- [x] Capture screenshot evidence of test execution
- [x] Verify logging middleware (check access.log and error.log)
- [x] Check bug tracker for any new issues
- [x] Document findings in test execution report

---

## Screenshot Evidence (Sprint 4)

- `tests/unitTests/S4-Team3-Unit-01-SmokePass.png` - Terminal smoke test pass output.
- `tests/unitTests/S4-Postman-RunnerSummary-Ownership-02.png` - Ownership/Auth collection runner summary (Passed 9, Failed 0).
- `tests/unitTests/jsonTest/S4-Postman-AddItem-UserA.png` - Item creation success (201).
- `tests/unitTests/jsonTest/S4-Postman-MissingAuth.png` - Unauthorized request blocked (401).
- `tests/unitTests/jsonTest/S4-Postman-UserBaddItemToUserA.png` - Ownership protection evidence (403).
- `tests/unitTests/jsonTest/S4-Postman-UserAdeleteItem.png` - Owner delete success (204).

---

## Test Artifacts

- Test Script: `tests/api-smoke.ps1`
- Postman Collection: `tests/PostmanOwnershipTests.collection.json`
- Server Logs: `backend/logs/access.log`, `backend/logs/error.log`
- Happy/Rainy Test Inventory: `tests/Functional_Test_Plan.md` (Section 7)
- Logging Verification: access.log confirmed request traces; error.log reviewed for new critical errors during successful validation.
