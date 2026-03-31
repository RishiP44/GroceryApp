# TODO (Tests Team 3)

## Setup
- Initialize testing framework configuration inside `tests/`.
- Given the shift from SQLite to MongoDB, decide on test database strategy (e.g., test pointing to a separate `grocery_test` database or using `mongodb-memory-server`).

## Functional Test Plan Document
- Create a formal Functional Test Plan (`tests/Functional_Test_Plan.md`) defining the testing strategies for the application.
- Outline positive test scenarios (Valid Registration, Valid Login, Successfully Creating an Item, Updating an owned Item).
- Outline negative test scenarios (Invalid Login, Missing DB Fields, Trying to delete an Item owned by a different user, accessing a protected route without a token).

## Core API Tests
- Write test scripts implementing the Functional Test Plan using Supertest (or chosen framework).
- Implement User Management tests: Registration endpoint returns 201, Login returns token.
- Implement Ownership tests: 
  - User A creates task X. 
  - User B attempts to edit task X. (Expect 403 Forbidden or 404 Not Found depending on implementation).
- Implement standard CRUD tests using the authenticated Mongoose database models.

## Execution Evidence
- Run all tests and generate a detailed report output.
- Save the terminal execution logs or HTML report as Execution Evidence (e.g., `tests/Test_Evidence.txt`).
- Validate that the new logging middleware implemented by the Backend team outputs correctly during the test runs without crashing.

## Documentation & Demo
- Update README with precise commands on how to run the automated functional tests.
- Provide explanations of what the tests cover.
- Present execution evidence as part of the overall project submission.
