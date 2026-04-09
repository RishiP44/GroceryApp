# TODO (Tests Team 3)

## --- Sprint 4: Validation & Evaluation ---

Sprint Goal
- Validate and evaluate all Sprint 3 implementations and the merged Assignment 2 contents.
- Confirm completed backlog items meet unit, functional, and performance expectations from Sprint 1 and Sprint 2 test plans.

Assignment Deliverables
- Validation Test Execution Report covering functional and performance evidence.
- Issue Tracking Verification & Closure Report.
- Peer Code Review Findings.
- Updated documentation.
- Sprint Review & Retrospective Summary.

Team 3: Testing Ownership
- Execute all unit tests and record pass/fail results.
- Execute all functional test cases and capture evidence.
- Verify Sprint 3 features against the functional test plan and the assignment 2 test plan.
- Confirm issue closure status for bugs found during validation.
- Update testing documents with results, screenshots, and notes.

Team 4: Performance Ownership
- Run the performance test scenarios and capture response-time, throughput, and error metrics.
- Compare results against the Sprint 2 baseline and document any regressions or improvements.
- Record the load-test configuration, dataset assumptions, and environment details used for each run.
- Summarize tuning recommendations and outstanding performance risks.

Other Teams / Shared Ownership
- Peer code review findings should be collected separately from testing evidence.
- Requirements, design, and general project documentation updates should be tracked separately.
- Sprint review and retrospective notes should be summarized separately for submission.
- If new bugs are found outside testing or performance scope, create and log them in the issue tracker before closing the verification report.

Submission Package Structure
- test-execution/ for functional and performance reports.
- code-review/ for peer review notes and summaries.
- issues/ for the updated issue tracker.
- documentation/ for updated design, requirements, and test docs.
- screenshots/ for testing and validation evidence.
- sprint4-summary.pdf for the review and retrospective summary.

## --- Phase 1: Assignment 2 (PoC) ---

Status Snapshot (2026-04-05)
- Team 3 Phase 1 testing scope: Completed
- Remaining items in this file under Phase 2 are future backlog

### Team 3 Progress Log
- Step 1 started on 2026-04-02.
- Scope freeze artifact created: tests/01-Scope-Freeze.md
- Team 1 and Team 2 confirmation checklist created: tests/01-Team1-Team2-Confirmation-Checklist.md
- Functional test plan created: tests/Functional_Test_Plan.md
- Functional execution evidence created: tests/Functional_Test_Execution_Evidence.md
- Postman ownership collection prepared: tests/PostmanOwnershipTests.collection.json
- Done: Team readiness assumptions captured in `01-Team1-Team2-Confirmation-Checklist.md` and execution proceeded with available integrated branch.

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
- Done: README updated with test commands and scope explanation.
- Done: execution evidence included for submission in `Functional_Test_Execution_Evidence.md`.

## --- Phase 2: Final Project ---

### E2E System Testing & Validation
- **Frontend Automation:** Ascend from basic API functional testing to Full End-to-End (E2E) UI testing using frameworks like **Cypress** or **Selenium**. Automate a browser instance logging into the Frontend layout, clicking the '+' Floating Action Button, and asserting the created item populates the list.
- **Advanced Edge Cases:** Create automated tests specifically for the advanced Phase 2 backend query features (ensuring the `?purchased=true` query accurately filters out unpurchased elements under testing).

### CI/CD Pipeline Integration
- Write a GitHub Actions YAML workflow script (e.g., `.github/workflows/tests.yml`).
- Configure the CI/CD pipeline so that every time a developer creates a Pull Request into the main branch, our **Functional and E2E Test Suite executes automatically**.
- Institute a policy that blocks PR merges if any unit/functional tests fail.
