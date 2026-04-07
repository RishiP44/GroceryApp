# Sprint 2 Functional Test Plan

## 1. Test Objective
Validate the Lab5 CRUD baseline and document how Team 3 will use those checks as the foundation for later A2-level enhancements.

## 2. Test Scope
In scope:
- Item list retrieval
- Item creation, update, toggle, and delete
- Input validation for required fields
- Persistence after restart

Out of scope:
- Authentication and ownership tests
- Full browser automation suite
- Non-functional load and stress validation

## 3. Environment
- Node.js runtime
- Lab5 backend running at http://localhost:3000
- Local SQLite database file
- Manual browser checks and Postman requests

## 4. Functional Test Cases

| Test ID | Linked Story | Preconditions | Steps | Expected Result | Pass Criteria |
|---|---|---|---|---|---|
| FT-01 | US-01 | Server is running | Call GET /api/items | Returns item list | HTTP 200 and array payload |
| FT-02 | US-01 | Server is running | Create item with valid payload | New item is created | HTTP 201 and item fields returned |
| FT-03 | US-01 | Existing item present | Update item with valid payload | Item is updated | HTTP 200 and new values returned |
| FT-04 | US-01 | Existing item present | Toggle purchased state | Purchased flag flips | HTTP 200 and toggled value returned |
| FT-05 | US-01 | Existing item present | Delete item | Item is removed | HTTP 204 and item no longer listed |
| FT-06 | US-02 | Server restarted after saving item | Reopen list after restart | Item still exists | Persistence confirmed |
| FT-07 | US-02 | Invalid create payload | Submit missing name or bad quantity | Validation error returned | HTTP 400 |
| FT-08 | US-03 | Server is running | Load static frontend in browser | UI opens successfully | Page renders and can call API |
| FT-09 | US-04 | Baseline documentation exists | Review request log and response outputs | Behavior recorded | Evidence captured |
| FT-10 | US-05 | Test script available | Execute smoke-style CRUD sequence | Test sequence completes | Expected CRUD statuses observed |
| FT-11 | US-05 | Developer workflow available | Run manual Postman request set | Requests succeed for valid inputs | Responses match expectations |

## 5. Entry and Exit Criteria
Entry:
- Server starts without fatal errors
- SQLite database is available
- Sample items or test data are present

Exit:
- All mandatory CRUD tests FT-01 to FT-07 pass
- Evidence is captured for UI and API checks
- Any defects are recorded in the issue tracker

## 6. Defect Severity Model
- Critical: breaks CRUD access or deletes data unexpectedly
- Major: causes incorrect item state or persistence failure
- Minor: non-blocking validation or message mismatch

## Evidence and Assumptions
- Evidence: Lab5 exposes CRUD endpoints and a health endpoint.
- Assumption: Sprint 2 testing focuses on the baseline, not auth/ownership flows.
