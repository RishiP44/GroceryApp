# Sprint 2 PoC Verification and Issue Tracking

## Objective
Verify the Lab5 baseline as the Sprint 2 starting point and identify what Team 3 still needs to design, validate, and document to move toward the A2 target state.

## Verification Method
- Source walkthrough of the Lab5 backend and static frontend
- Review of runtime scripts and database setup
- Manual API verification of CRUD behavior only
- Gap analysis against target A2 capabilities

## Verification Summary

| Issue ID | Requirement / Story | Current Status | Evidence Summary | Decision |
|---|---|---|---|---|
| ISS-01 | Basic item CRUD API | Done | Lab5 already provides GET, POST, PUT, PATCH, and DELETE endpoints | Close issue |
| ISS-02 | Persistent local storage | Done | SQLite database file is present and initialized on startup | Close issue |
| ISS-03 | Static frontend serving | Done | Public directory is served by Express | Close issue |
| ISS-04 | Input validation and safe error handling | In Progress | Validation exists, but error handling is still route-local and repetitive | Keep active |
| ISS-05 | Modular backend structure | Not Started | Lab5 keeps server logic in one file | Keep open |
| ISS-06 | Authentication and authorization | Not Started | Lab5 has no sign-in, token, or ownership model | Keep open |
| ISS-07 | Functional test specification | In Progress | Test plan can be documented from Lab5 flows, but formal evidence is still needed | Keep active |
| ISS-08 | Performance test specification | Not Started | No load profile or threshold documentation exists yet | Keep open |
| ISS-09 | Sprint review evidence and scrum artifacts | In Progress | Sprint notes can be prepared, but board and burndown evidence still need final assembly | Keep active |

## New Issues Identified During Verification

| New Issue ID | Description | Priority | Rationale |
|---|---|---|---|
| ISS-10 | Split server into config, routes, and data modules | High | Required for maintainability and for moving beyond the Lab5 monolith |
| ISS-11 | Add authentication and item ownership design | High | Needed to reach the richer A2 target state |
| ISS-12 | Define numeric performance thresholds for CRUD endpoints | Medium | Needed for Sprint 2 performance planning |
| ISS-13 | Produce reusable test matrix for CRUD and negative cases | Medium | Needed for grading traceability and Sprint 3 readiness |

## Status Update Rules Used
- Done: existing Lab5 capability already demonstrated in source
- In Progress: partially supported or present, but not yet fully documented for Sprint 2 evidence
- Not Started: not present in the Lab5 baseline and must be designed for later work

## Recommended Agile Board Updates
1. Close ISS-01, ISS-02, and ISS-03.
2. Keep ISS-04, ISS-07, and ISS-09 active for documentation completion.
3. Add ISS-10 through ISS-13 as Team 3 backlog items.
4. Use the refined requirements document to link each issue to a testable story.

## Evidence and Assumptions
- Evidence: Lab5 server.js implements CRUD endpoints on SQLite and serves a static frontend.
- Assumption: Sprint 2 tracks documentation and design readiness rather than full code delivery.
