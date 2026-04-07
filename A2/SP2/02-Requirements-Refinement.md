# Sprint 2 Requirements Refinement

## Goal
Update the Sprint 2 backlog so Team 3 can move from the Lab5 CRUD baseline toward the richer A2 target in a realistic, traceable sequence.

## Refined User Stories

### US-01 Basic CRUD Baseline
As a user, I want to create, view, update, toggle, and delete grocery items so that I can manage a shopping list.

Acceptance Criteria:
- GET /api/items returns the list of stored items.
- POST /api/items creates a new item with valid input.
- PUT /api/items/:id updates an existing item.
- PATCH /api/items/:id/toggle flips the purchased state.
- DELETE /api/items/:id removes an item.

Status after verification: Done

### US-02 Persistent Local Storage
As a user, I want the shopping list to persist across restarts so that I do not lose my data.

Acceptance Criteria:
- Database file exists and is opened on server start.
- Seed data is inserted only when the table is empty.
- Restarting the server preserves saved items.

Status after verification: Done

### US-03 Maintainable Service Structure
As a developer, I want the application to be organized into clear layers so that it is easier to extend in Sprint 3.

Acceptance Criteria:
- Server entry point is separated from future design notes.
- Data access, configuration, and routes can be separated in later work.
- The current baseline is documented as a monolith to be improved.

Status after verification: In Progress

### US-04 Secure Access and Ownership
As a team, we want to add authentication and ownership rules so that later versions can protect user-specific data.

Acceptance Criteria:
- Login and token-based access are defined in the design.
- Item ownership is part of the backlog for later implementation.
- Unauthorized access scenarios are listed in the test plan.

Status after verification: Not Started

### US-05 Verification-Ready Testing
As a team, we want repeatable tests so that CRUD behavior and future security changes can be validated quickly.

Acceptance Criteria:
- Functional test cases cover valid and invalid CRUD flows.
- Performance targets are numeric and measurable.
- Review evidence can be reproduced from the documented plan.

Status after verification: In Progress

## Traceability Matrix

| Story | Related Issues | Design Components | Functional Tests | Performance Tests |
|---|---|---|---|---|
| US-01 | ISS-01 | Item routes, validation rules | FT-01 to FT-05 | PT-01 |
| US-02 | ISS-02 | SQLite persistence, startup seeding | FT-06 | PT-02 |
| US-03 | ISS-04, ISS-10 | Future module split, config layer | FT-07 | PT-03 |
| US-04 | ISS-06, ISS-11 | Auth and ownership design | FT-08 to FT-10 | PT-04 |
| US-05 | ISS-07, ISS-12, ISS-13 | Test harness and performance plan | FT-11, FT-12 | PT-01 to PT-05 |

## Sprint 3 Backlog Proposal
1. Separate the monolithic server into modules.
2. Design auth and ownership rules before coding them.
3. Execute the functional test matrix and collect evidence.
4. Run baseline performance measurements on the CRUD API.

## Evidence and Assumptions
- Evidence: Lab5 already supports CRUD and persistence.
- Assumption: Sprint 2 requirements should describe the path from baseline CRUD to the later secure A2 design.
