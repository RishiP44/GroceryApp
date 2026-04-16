# Tests Overview

## Purpose
This folder contains all automated and manual test assets for the project, ensuring the quality, reliability, and correctness of both backend and frontend components. It includes unit tests, integration tests, functional test plans, execution evidence, and testing guides.

## Structure & Flow

1. **Unit Tests: [`unit_test/`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/tree/team3-dev-branch/A2/tests/unitTests)**
   - Automated tests for backend models, middleware, and API endpoints
   - Files: `Task.test.js`, `User.test.js`, `auth.test.js`, `database.test.js`, `api.test.js`, `asyncHandler.test.js`
   - Ensures backend logic works as intended and edge cases are handled

2. **Frontend Tests: [`../frontend/tests/`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/tree/team3-dev-branch/A2/frontend/tests)**
   - Automated tests for UI logic and API integration
   - Files: `api.test.js`, `app.test.js`
   - Validates user interface behavior and API communication

3. **Functional Test Documentation**
   - [`Functional_Test_Report.md`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/blob/team3-dev-branch/A2/tests/Functional_Test_Report.md): Comprehensive report of functional test execution, including test cases, results, and evidence
   - [`SPRINT4-TEST-REPORT.md`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/blob/team3-dev-branch/A2/tests/SPRINT4-TEST-REPORT.md): Sprint 4-specific test checklist and results
   - [`TESTING-GUIDE.md`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/blob/team3-dev-branch/A2/tests/TESTING-GUIDE.md): Instructions for running UI, terminal, and Postman tests

4. **Test Scripts & Collections**
   - [`api-smoke.ps1`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/blob/team3-dev-branch/A2/tests/api-smoke.ps1): PowerShell script for API smoke testing
   - [`PostmanOwnershipTests.collection.json`](https://github.com/ProfRRC-AC-CST8411/FinalProject-2026W/blob/team3-dev-branch/A2/tests/PostmanOwnershipTests.collection.json): Postman collection for API ownership and access control tests

5. **Supporting Documentation**
   - `Functional_Test_Plan.md`: (If present) Test planning and strategy
   - `TODO.md`: Ongoing test tasks and backlog
   - `UiTesting.md`, `TerminalTesting.md`, `PostmanTesting.md`: (If present) Additional guides for specific test types

## Test Execution Flow Example

1. **Developer runs unit tests** using a test runner (e.g., Jest, Mocha)
2. **Functional tests** are executed manually or via scripts/Postman
3. **Results and evidence** are recorded in the relevant markdown reports
4. **Testing guides** provide step-by-step instructions for new contributors

## Key Features
- Comprehensive backend and frontend test coverage
- Automated and manual test assets
- Clear documentation and evidence for QA and audits
- PowerShell and Postman integration for automation
- Easy onboarding for new testers

---

For more details on test cases and execution, see the Functional_Test_Report.md and TESTING-GUIDE.md files.
