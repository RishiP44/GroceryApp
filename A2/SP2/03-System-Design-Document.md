# Sprint 2 System Design Document

## 1. Architecture Overview
The Lab5 baseline uses a simple client-server architecture with a browser frontend, an Express server, and a local SQLite database. Sprint 2 documents how Team 3 can evolve that baseline into a more maintainable A2-style design.

### High-Level Components
- Browser frontend: static shopping list user interface
- Express API server: item CRUD and health endpoints
- SQLite data layer: file-based persistence
- Minimal operational layer: startup seeding and request logging

## 2. Logical Architecture Diagram

```mermaid
flowchart LR
    U[User Browser] --> F[Static Frontend]
    F -->|HTTP REST| A[Express Server]
    A --> V[Validation Logic]
    A --> R[CRUD Route Handlers]
    R --> D[SQLite Access Layer]
    D --> DB[(grocery.db)]
    A --> H[Health Endpoint]
```

## 3. Module Responsibilities

### Frontend
- Presents the shopping list UI
- Sends CRUD requests to the backend
- Displays item state changes returned by the API

### Backend Core
- Boots the server and registers middleware
- Validates CRUD input
- Handles item list, create, update, toggle, and delete workflows

### Data Layer
- Stores grocery items in a SQLite file
- Preserves data across restarts
- Seeds sample rows only when empty

### Future Team 3 Enhancements for Sprint 3
- Split the monolithic server into config, routes, and data modules
- Add a formal auth and ownership layer if the assignment requires user separation
- Add reusable error-handling helpers and test fixtures

## 4. Interfaces and Contracts

### CRUD Endpoints
- GET /api/items
- POST /api/items
- PUT /api/items/:id
- PATCH /api/items/:id/toggle
- DELETE /api/items/:id

### Operational Endpoint
- GET /api/health

## 5. Design Changes Proposed for Sprint 3
1. Separate route handlers from the startup script.
2. Introduce shared validation and error utilities.
3. Define whether auth and ownership are required in the final target scope.
4. Add API-level metrics or load-test hooks if Sprint 3 requires evidence.

## 6. Non-Functional Design Notes
- Simplicity: the baseline is intentionally small and easy to run
- Reliability: SQLite persistence keeps data across restarts
- Maintainability: current design is functional but monolithic
- Testability: CRUD behavior is deterministic and easy to verify manually

## Evidence and Assumptions
- Evidence: Lab5 server.js shows one-file Express + SQLite CRUD logic.
- Assumption: Sprint 2 design should describe the baseline and the planned refactor path, not claim completed modularization that is not in Lab5.
