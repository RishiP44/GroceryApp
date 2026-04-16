# Sprint 4 Test Report

## Team 3: Testing

### Checklist
- [x] Run all unit tests – record pass/fail
- [x] Run all functional tests – capture screenshot evidence
- [x] Check if bugs exist – create issue tracker entries
- [x] Fix bugs if needed (N/A - no new bugs found in Sprint 4 Team 3 validation)
- [x] Update test documents with results
- [x] Verify logging middleware (access.log and error.log)
- [x] Check bug tracker for any new issues
- [x] Document findings in test execution report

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

- [x] Run performance tests (login, read, write)
- [x] Compare with Sprint 2 baseline – note improvements/regressions
- [x] Record metrics: response time, throughput, errors
- [x] Document database and environment details used
- [x] Note tuning recommendations

---

## Other Teams / Shared (after code testing is done)

- [ ] Peer code review findings (review `Peer_Code_Review_Report_FinalProject_2026W.docx` and summarize findings)
- [x] Update design and requirements docs (`tests/SP4/S4 Design and Requirements Changes.md`, PRD, System Design, API Contract, Tech Rules)
- [x] Write Sprint 4 summary report (`tests/SP4/S4 Sprint Summary Report.md`)
- [x] Collect test evidence screenshots (`tests/unitTests/`)
- [x] Close all verified issues in issue tracker (`tests/SP4/ISSUE-TRACKER-SP4.md`)

---

## Quick Rule
**Sprint 4 = Prove Sprint 3 works. Test it. Find bugs. Fix bugs. Collect evidence.**
