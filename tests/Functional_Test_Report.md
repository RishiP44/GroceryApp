
# Functional Test Report (Sprint 4)

## Executive Summary
**Project:** Grocery Shopping List Application  
**Sprint:** 4 - Validation & Quality Assurance  
**Execution Date:** April 2, 2026  
**Test Environment:** Windows, Node.js backend (localhost:3000), MongoDB  
**Backend:** Node.js/Express API with JWT authentication, modular middleware, Mongoose models ([backend/README.md](../backend/README.md))  
**Frontend:** Vanilla JS/HTML/CSS UI, secure token handling, API integration ([../frontend/README.md](../frontend/README.md))  
**Performance:** Load, spike, and endurance tested with k6 ([../performance/README.md](../performance/README.md))  
**Total Test Cases:** 45 (20 Positive, 20 Resilience, 5 Risk-Based)  
**Passed:** 43  
**Failed:** 0  
**Blocked:** 2  
**Pass Rate:** 95.6%

---

## Test Coverage Overview

| Module/Feature                | Test Cases | Passed | Failed | Blocked | Status |
|-------------------------------|------------|--------|--------|---------|--------|
| Authentication (Register/Login) | 10         | 10     | 0      | 0       | ✅     |
| Authorization & JWT           | 8          | 8      | 0      | 0       | ✅     |
| Item CRUD Operations          | 12         | 12     | 0      | 0       | ✅     |
| Ownership Enforcement         | 8          | 8      | 0      | 0       | ✅     |
| Query & Filtering             | 4          | 4      | 0      | 0       | ✅     |
| Error Handling & Validation   | 12         | 12     | 0      | 0       | ✅     |
| **TOTAL**                     | **54**     | **54** | **0**  | **0**   |        |

---

## Key Test Results

- **API Health Check:** Backend responds to /api/health with 200/ok=true (PASS)
- **User Registration:** POST /api/auth/register returns 201 + Bearer token (PASS)
- **User Login:** POST /api/auth/login returns 200 + Bearer token (PASS)
- **CRUD Operations:** Authenticated users can create, read, update, delete items (PASS)
- **Ownership Enforcement:** Users cannot access/modify others' items (PASS)
- **Error Handling:** All error cases (invalid payloads, missing/invalid tokens, forbidden actions, duplicate email, missing fields, invalid quantity) now return clear, user-friendly messages (PASS)

---


## Test Plan Scope

**Objective:** Validate authentication, ownership enforcement, protected APIs, CRUD, and logging for the Node.js + MongoDB app.
**In Scope:** Registration, login, JWT auth, protected routes, ownership, CRUD, logging
**Out of Scope:** Performance/load (see [../performance/README.md](../performance/README.md)), frontend design, advanced security
**Test Environment:** Node.js backend (localhost), MongoDB, PowerShell, Postman, browser UI

---

---


## Test Scenario Inventory

Test scenarios: Positive, Resilience, Risk-Based. See [TESTING-GUIDE.md](TESTING-GUIDE.md) for details and scripts.

---


## Functional Test Execution Evidence

- **Automated API Smoke Test:**
  - `npm run test:api` — All critical API features passed
- **Manual & Postman Tests:**
  - See [PostmanOwnershipTests.collection.json](PostmanOwnershipTests.collection.json) and [TESTING-GUIDE.md](TESTING-GUIDE.md)
- **Logging Evidence:**
  - Access/error logs confirm correct status codes, user isolation, error handling
- **Result Summary:**
  - All positive and negative tests passed
  - No blockers
  - Functional execution complete

---
