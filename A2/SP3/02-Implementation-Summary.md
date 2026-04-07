# Sprint 3 Implementation Summary

## 1. Purpose
Summarize the high-priority implementation work completed after Sprint 2 and explain how the code evolved from the Lab5 baseline.

## 2. Major Changes Implemented

### 2.1 Data Layer Modernization
- The original SQLite-backed persistence model was replaced with MongoDB and Mongoose.
- Data models were introduced for users and grocery items.
- Startup logic was updated to connect to the database before serving requests.

### 2.2 Backend Modularity
- The backend was separated into config, models, middleware, and utility modules.
- Shared concerns such as auth helpers, async handling, and request logging were extracted from the main server file.
- The server entry point now focuses on route orchestration and startup behavior.

### 2.3 Authentication and Ownership
- User registration and login were added.
- JWT-based authentication protects the item APIs.
- Ownership checks ensure users can only access their own data.

### 2.4 Logging and Diagnostics
- Request logging was added for traceability.
- Error logging captures failures with request context.
- Startup and runtime messages help confirm service health.

## 3. Design-to-Code Traceability

| Design Area | Implemented Code Outcome | Notes |
|---|---|---|
| Database modernization | MongoDB/Mongoose integration | Replaced file-based SQLite persistence |
| Modular architecture | config/models/middleware/utils folders | Improves maintainability and testability |
| Secure access | JWT auth and ownership checks | Protects user-specific item data |
| Observability | Request and error logging | Supports debugging and review evidence |
| API validation | Guard clauses and route-level checks | Improves correctness and user feedback |

## 4. Coding Standards and Maintainability
- Code is organized by concern instead of keeping everything in a single script.
- Shared helper functions reduce duplication.
- Route handlers are clearer and easier to reason about during testing.
- The implementation is consistent with incremental Agile changes rather than a large one-shot rewrite.

## 5. Constraints and Team 3 Notes
- The upstream baseline did not provide a clean architecture handoff, so Team 3 had to spend extra effort stabilizing the structure for implementation and testing.
- This increased coordination pressure on Team 3, especially around verification and documentation consistency.
- The final result still follows the sprint goal: implement the highest-priority requirements and prove them with tests.

## 6. Evidence and Assumptions
- Evidence: The current A2 repository contains MongoDB-backed modules, auth, logging, and ownership enforcement.
- Assumption: This summary reflects the completed Sprint 3 implementation state used for reporting and review.
