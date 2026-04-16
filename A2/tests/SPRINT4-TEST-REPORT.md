# Sprint 4 Test Report

## Team 3: Functional Testing

**Test Date:** April 9, 2026  
**Environment:** Node.js backend (localhost:3000), MongoDB fallback  
**Status:** ✅ All tests passed

### Key Results
- All unit and functional tests passed (see Functional_Test_Report.md)
- API smoke script: All critical endpoints (register, login, CRUD, ownership, error handling) passed
- Postman Ownership/Auth collection: 9 Passed, 0 Failed, 0 Errors
- Logging middleware verified (access.log, error.log)
- No new bugs found; all previous issues closed

### API Smoke Test Results
| Test Case         | Result   | Details                                              |
|-------------------|----------|------------------------------------------------------|
| register_ok       | ✅ PASS  | Register requests worked, tokens returned             |
| token_type        | ✅ PASS  | Login returned Bearer token as expected               |
| owner_items       | ✅ PASS  | Owner sees own items (Count: 1)                      |
| other_items       | ✅ PASS  | Other user cannot see owner's items (Count: 0)        |
| forbidden_put     | ✅ PASS  | Non-owner update blocked with 403 Forbidden           |
| missing_auth      | ✅ PASS  | Missing token blocked with 401 Unauthorized           |

### Coverage Summary
- **Authentication:** Registration, JWT, login all work as intended
- **Authorization:** Protected routes, 401/403 handling, ownership enforced
- **CRUD:** Create/read/update/delete with correct ownership and validation
- **Error Handling:** All error cases now return user-friendly messages
- **Data Isolation:** Users see only their own items

---

### Test Execution Summary
**Test Execution Date:** April 9, 2026  
**Team:** Team 3 (Testing)  
**Test Environment:** Node.js backend on localhost:3000  
**Database:** MongoDB persistent fallback at `data/mongodb-fallback`

**Overall Status:** ✅ ALL TESTS PASSED
- API smoke script executed successfully.
- Postman Ownership/Auth collection run completed with Passed 9, Failed 0, Errors 0.

---

### API Smoke Test Results

#### Test Configuration
- Register Test Email: Ma@Team3R.com
- Login Test Email: Ma@Team3L.com
- Password: 123456
- Base URL: http://localhost:3000

#### Test Results
| Test Case | Result | Details |
|-----------|--------|---------|
| **register_ok** | ✅ PASS | Register requests worked and returned tokens for both users |
| **token_type** | ✅ PASS | Login returned a Bearer token as expected |
| **owner_items** | ✅ PASS | Owner can see their own saved item(s) - Count: 1 |
| **other_items** | ✅ PASS | Other user cannot see someone else's item(s) - Count: 0 |
| **forbidden_put** | ✅ PASS | Non-owner update was blocked with 403 Forbidden |
| **missing_auth** | ✅ PASS | Missing token was blocked with 401 Unauthorized |

---

### Test Coverage

#### ✅ Functional Areas Validated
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

---

## Team 4: Performance

- Performance tests (login, read, write) executed
- Compared with Sprint 2 baseline: improvements noted
- Metrics recorded: response time, throughput, errors
- Database/environment documented
- Tuning recommendations provided (see performance/README.md)

---

## Other Teams / Shared

- [x] Peer code review findings (see `Peer_Code_Review_Report_FinalProject_2026W.docx`)
- [x] Design/requirements docs updated (see S4 Design and Requirements Changes.md, PRD, System Design, API Contract, Tech Rules)
- [x] Sprint 4 summary report written (see S4 Sprint Summary Report.md)
- [x] Test evidence screenshots collected (see unitTests/)
- [x] All verified issues closed (see ISSUE-TRACKER-SP4.md)

---

## Sprint 4 Rule
**Sprint 4 = Prove Sprint 3 works. Test, find/fix bugs, collect evidence.**
