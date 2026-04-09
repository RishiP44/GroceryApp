# Sprint 4 Issue Tracker (Team 3)

Date: 2026-04-09
Scope: Team 3 validation run for unit and functional testing

## Validation Inputs Reviewed
- API smoke test run from tests/api-smoke.ps1
- Postman Ownership/Auth collection run summary
- Screenshot evidence from tests/unitTests/

## Issue Tracking Outcome
- No new bugs found in Sprint 4 Team 3 validation.
- All tested cases passed in current run.

## Status Overview

| Category | Count | Notes |
|---|---|---|
| Closed validation notes | 2 | No defects found; duplicate registration behaved as expected |
| Open monitoring items | 1 | MongoMemoryServer startup warning observed earlier, no functional impact in Sprint 4 |
| Open improvement items | 2 | Postman environment consistency and evidence indexing |
| Blocking defects | 0 | No blocker prevented Sprint 4 completion |

## Sprint 4 Closure Summary
- Team 3 completed validation without any new blocking defects.
- Auth, ownership, CRUD, logging, and evidence collection were verified.
- Remaining open items are non-blocking monitoring or documentation improvements only.
- This tracker is ready for Sprint 4 submission review.

## Defect Triage Policy Used
- Critical defect: blocks authentication, authorization, or core CRUD flow.
- Major defect: wrong status code/behavior for protected or ownership routes.
- Minor defect: non-blocking response formatting/logging/usability issues.
- Observation/Risk: not a failing bug, but a stability or maintainability concern.

## Entry Log
| Entry ID | Date | Type | Status | Summary |
|---|---|---|---|---|
| SP4-T3-001 | 2026-04-09 | Validation Note | Closed | No new bugs found in Sprint 4 Team 3 validation. |
| SP4-T3-002 | 2026-04-09 | Observation/Risk | Closed (Accepted) | Duplicate registration returns 409 as expected; treated as expected behavior, not defect. |
| SP4-T3-003 | 2026-04-09 | Observation/Risk | Open (Monitor) | MongoMemoryServer showed startup fallback warning before successful connection. No functional failure observed. |
| SP4-T3-004 | 2026-04-09 | Improvement | Open (Backlog) | Standardize Postman environment setup to reduce token/environment misconfiguration during manual runs. |
| SP4-T3-005 | 2026-04-09 | Improvement | Open (Backlog) | Add a small evidence index mapping screenshot filenames to test IDs for faster grading traceability. |

## Detailed Notes Per Entry

### SP4-T3-001
- Evidence: tests/api-smoke.ps1 output, Postman runner summary, screenshot set under tests/unitTests.
- Closure reason: No failed test case and expected auth/ownership status codes were verified.

### SP4-T3-002
- Evidence: Register requests in Postman and scripted runs can return 409 for previously used email.
- Triage decision: Expected API behavior per duplicate-email rule.
- Closure reason: No code change needed.

### SP4-T3-003
- Evidence: Startup logs showed fallback warning before service became healthy and tests passed.
- Impact: Low, because service remained available for Sprint 4 validation.
- Next action: Monitor in future runs; convert to defect only if startup reliability degrades.

### SP4-T3-004
- Evidence: Manual Postman runs can fail when environment/token variables are stale.
- Impact: Medium for tester productivity, low for runtime system behavior.
- Next action: Add environment checklist to test guide.

### SP4-T3-005
- Evidence: Multiple screenshots exist; mapping to exact test IDs improves audit readiness.
- Impact: Low technical risk, medium documentation quality gain.
- Next action: Add screenshot-to-test mapping table in Sprint 4 report.

## Notes
- Because no defects were identified in this validation cycle, bug-fix work is marked as N/A for Team 3.
- Open items above are quality improvements/monitoring notes, not failing defects from Sprint 4 execution.
