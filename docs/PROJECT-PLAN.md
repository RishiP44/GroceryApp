# Grocery App Master Execution Plan

This document serves as the high-level roadmap for all four teams working on the Grocery Application. It aligns our workflow with the exact requirements of **Assignment 2 (Node.js PoC)** and outlines how these Proof of Concept features will merge into **Phase 2 (The Final Project)**.

---

## 🚀 Phase 1: Assignment 2 (Node.js Proof of Concept)
**Goal:** Modernize the basic in-memory Node.js application by integrating MongoDB, user management, system logging, and rigorous testing deliverables. Note: This phase focuses heavily on backend infrastructure and test plans.

### Project Setup
- Create an `A2` folder in the GitHub Final Project space to house the isolated Proof of Concept.
- Ensure proper project structure (`models/`, `middleware/`, `config/`).

### Team 1 & Team 2 (Backend & Infrastructure)
According to the A2 Requirements, Teams 1 and 2 share the responsibility of modernizing the core API and Database layers:
1. **User Management:**
   - Create the Mongoose `User` model.
   - Implement functional `/register` and `/login` endpoints.
2. **MongoDB & Mongoose Integration (Team 1 Lead):**
   - Replace in-memory storage with a MongoDB connection file.
   - Implement the `Task` (Grocery Item) Mongoose model.
   - Update all CRUD operations to use the new database with proper `async/await` and error handling.
3. **Task Ownership (Team 1/2):**
   - Ensure created tasks are associated with the authenticated User.
   - Restrict GET/UPDATE/DELETE operations so users only modify their *own* tasks. Validation and error messages must be present.
4. **Logging Mechanism (Team 1 Lead):**
   - Implement logging middleware tracking timestamp, method, URL, status code, and user info (if authenticated).
   - Implement persistent error logging (to a file or a dedicated MongoDB collection).

### Team 3 (Functional Testing)
1. **Test Plan Creation:** Draft a formal Functional Test Plan document.
2. **Test Demonstration:** Outline and execute Positive Tests (e.g., successful login, successful task creation) and Negative Tests (e.g., unauthorized access, invalid registration).
3. **Execution Evidence:** Generate and save test execution reports.

### Team 4 (Performance Testing)
1. **Performance Plan Creation:** Draft a formal Performance Test Plan document outlining load expectations.
2. **Load Testing execution:** Run basic load tests against the endpoints (specifically hitting the API and database).
3. **Summary of Findings:** Provide a summary detailing the application's performance under simulated load.

### All Teams (Documentation & Demo)
- Update the main `README.md` with complete installation steps and API usage examples.
- Include explicit explanations of the logging mechanism and testing strategies.
- Provide Demo Evidence (Screenshots of the functioning system or exported Postman Collections).

---

## 🎯 Phase 2: The Final Project (Integration & UI)
**Goal:** Merge the A2 Proof of Concept smoothly into the Final Project space (Sprint 3) and integrate it with our polished Frontend UI.

### Integration (All Teams)
1. **Merge A2:** Ensure the PoC concepts and MongoDB logic merge easily into the final project base without regressing existing functionality.
2. **UI Consumption (Frontend):** Connect the "Editorial Grocer" Frontend UI (Vanilla CSS/JS) built previously to the newly secured A2 Backend endpoints.
   - Implement JWT token storage (`localStorage`) and interceptors in `services/api.js`.
3. **Advanced Features:** Implement remaining UI/UX requirements like Category Filtering (`?purchased=true`) and Batch Adding ("Common Essentials").
4. **Final Polish:** Ensure end-to-end functionality matches the overarching Sprint Plan and System Design documents. 

---

### Blockers & Feasibility
*   **Agile Rule:** If any task outlined above encounters a hard blocker, tag the task as **Not-Feasible** in our tracking documents and notify the team immediately.
