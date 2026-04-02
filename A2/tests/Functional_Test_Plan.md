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

## 7. Test Scenarios

### Positive Scenarios
1. Register User A -> token returned
2. Register/Login User B -> token returned
3. User A creates item -> 201
4. User A reads own items -> includes created item
5. User A deletes own item -> 204
6. /api/health reachable -> 200

### Negative Scenarios
1. Missing auth on protected route -> 401
2. User B updates User A item -> 403
3. User B deletes User A item -> 403
4. Duplicate register email -> 409 (or fallback login path in script)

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
