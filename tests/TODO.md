# TODO (Tests Team 3)

## Setup
- Initialize a testing configuration inside the `tests/` directory (create `package.json` if necessary, or use the root).
- Install testing utilities such as `vitest` and `supertest` (or `mocha` and `supertest`) as dev dependencies.
- Create configuration files for the test runner.
- Build a logical folder structure for test suites (e.g., separation for `api/` and `functional/` scenarios).

## Core Development
- Write an API test for `GET /api/items` to assert it resolves with a `200 OK` status and a successful JSON wrapper.
- Write an API test for `POST /api/items` to guarantee valid inputs successfully insert and return a `201 Created` or `200 OK`.
- Write an API test for `PUT /api/items/:id` to verify full updates to an item's details (Name, Quantity, Category) are persisted.
- Write an API test for `PATCH /api/items/:id/toggle` to ensure the `purchased` boolean properly switches states.
- Write an API test for `DELETE /api/items/:id` to check the resource is completely erased.

## Integration
- Write edge-case API tests for `POST /api/items` (e.g., submitting incomplete data) and assert it returns a `400 Bad Request`.
- Write edge-case API tests for `PUT` and `DELETE` on a non-existent item ID, ensuring safe failure like `404 Not Found`.
- Consolidate your testing sequence under a single npm script command (e.g., `"test": "vitest run"`).

## Testing / Validation
- Execute the test suite repeatedly against the locally running Node.js backend.
- Record any failing test cases and properly communicate the bugs to the Backend (Team 1) in a clear manner.
- Re-run failing API tests once the Backend team reports the bugs as fixed.
- Manually execute a full UI trace mapping to the defined user flows (Add, Edit, Mark Purchased, Delete) to confirm functional correctness.

## Finalization
- Compile all test outcomes into a single test run report.
- Establish setup/teardown hooks (e.g., clearing the SQLite database before/after runs) so tests do not impact genuine development records.
- Provide a sign-off explicitly declaring that all core functional features behave according to the PRD.
