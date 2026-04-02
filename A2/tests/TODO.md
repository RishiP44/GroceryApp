# TODO (Tests Team 3)

## --- Phase 1: Assignment 2 (PoC) ---

### Team 3 Progress Log
- Step 1 started on 2026-04-02.
- Scope freeze artifact created: tests/01-Scope-Freeze.md
- Team 1 and Team 2 confirmation checklist created: tests/01-Team1-Team2-Confirmation-Checklist.md
- Functional test plan created: tests/Functional_Test_Plan.md
- Functional execution evidence created: tests/Functional_Test_Execution_Evidence.md
- Postman ownership collection prepared: tests/PostmanOwnershipTests.collection.json
- Pending: sign-off from Team 1 and Team 2 on branch, endpoints, auth readiness, and logging readiness.

### Setup
- Initialize testing framework configuration inside `tests/`.
- Given the shift from SQLite to MongoDB, decide on test database strategy (e.g., test pointing to a separate `grocery_test` database or using `mongodb-memory-server`).

### Functional Test Plan Document
- Completed: formal Functional Test Plan created (`tests/Functional_Test_Plan.md`).
- Completed: positive scenarios documented and executed.
- Completed: negative scenarios documented and executed.

### Core API Tests
- Completed via scripted smoke tests and Postman collection:
  - Registration/login token issuance validated.
  - Ownership tests validated (403 on non-owner update/delete).
  - CRUD behavior validated for authenticated owner.

### Execution Evidence
- Completed: execution evidence captured in `tests/Functional_Test_Execution_Evidence.md`.
- Completed: terminal smoke test output and access-log evidence recorded.
- Completed: logging middleware behavior validated during functional runs.

### Documentation & Demo
- Update README with precise commands on how to run the automated functional tests.
- Provide explanations of what the tests cover.
- Present execution evidence as part of the overall project submission.

## --- Phase 2: Final Project ---

### E2E System Testing & Validation
- **Frontend Automation:** Ascend from basic API functional testing to Full End-to-End (E2E) UI testing using frameworks like **Cypress** or **Selenium**. Automate a browser instance logging into the Frontend layout, clicking the '+' Floating Action Button, and asserting the created item populates the list.
- **Advanced Edge Cases:** Create automated tests specifically for the advanced Phase 2 backend query features (ensuring the `?purchased=true` query accurately filters out unpurchased elements under testing).

### CI/CD Pipeline Integration
- Write a GitHub Actions YAML workflow script (e.g., `.github/workflows/tests.yml`).
- Configure the CI/CD pipeline so that every time a developer creates a Pull Request into the main branch, our **Functional and E2E Test Suite executes automatically**.
- Institute a policy that blocks PR merges if any unit/functional tests fail.
