# Sprint 3 Updated Backlog and Sprint Planning

## 1. Sprint Objective
Implement the high-priority requirements selected from the Sprint 2 backlog and validate them with functional and performance testing.

## 2. Selected High-Priority Items

| Item ID | Backlog Item | Priority | Story Points | Why Selected |
|---|---|---:|---:|---|
| SP3-01 | Move from SQLite to MongoDB/Mongoose | High | 8 | Required for a more realistic persistent data layer and better scalability |
| SP3-02 | Split backend into modular layers | High | 5 | Improves maintainability and makes testing easier |
| SP3-03 | Add authentication and ownership controls | High | 8 | Needed for protected user-specific data and rubric coverage |
| SP3-04 | Add request and error logging | Medium | 3 | Helps debugging, review evidence, and reliability |
| SP3-05 | Execute functional and performance tests | High | 5 | Team 3 responsibility and required deliverable |

## 3. Priority Justification
The selected items were chosen because they provide the highest business value and feasibility within Sprint 3:
- MongoDB/Mongoose modernizes the storage layer and supports the target A2 architecture.
- Modular backend layers reduce risk and improve code clarity.
- Authentication and ownership protect user data and address the most important functional gap from the baseline.
- Logging improves supportability and provides evidence during review.
- Testing is necessary to prove the implementation is correct and to satisfy the Team 3 deliverables.

## 4. Acceptance Criteria

### SP3-01 MongoDB/Mongoose Migration
- Application starts successfully with MongoDB connectivity.
- Data persists using Mongoose models.
- Existing item flows still work after migration.

### SP3-02 Modular Backend Layers
- Config, models, middleware, and utility concerns are separated.
- Startup logic is isolated from domain logic.
- The server remains runnable through standard npm scripts.

### SP3-03 Authentication and Ownership Controls
- Users can register and log in.
- API requests to protected endpoints require valid tokens.
- Non-owners cannot access or modify another user’s items.

### SP3-04 Request and Error Logging
- Incoming requests are logged.
- Unhandled errors are recorded with request context.
- Logging does not block normal API responses.

### SP3-05 Functional and Performance Testing
- Core functional test cases are executed and recorded.
- Performance baseline results are captured.
- Any failures are linked to issue tracker updates.

## 5. Sprint Planning Estimate

| Category | Estimated Effort | Notes |
|---|---:|---|
| Implementation | 24 points | Migration, modularization, and security controls |
| Testing | 10 points | Functional and performance execution |
| Documentation | 6 points | Review summary and retrospective |
| Total | 40 points | Sprint 3 planning total |

## 6. Dependencies and Constraints
- The sprint depends on the Lab5 baseline being stable enough to evolve.
- Missing or inconsistent upstream code increased Team 3 coordination effort.
- Testing work must stay aligned with the Sprint 2 functional and performance plans.
- Frequent commits and incremental verification are expected to reduce integration risk.

## 7. Evidence and Assumptions
- Evidence: The current A2 codebase already reflects the MongoDB/Mongoose and modular direction.
- Assumption: This planning doc reflects Team 3 execution after Sprint 2, not the original Lab5 baseline.
