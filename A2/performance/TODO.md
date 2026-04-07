# TODO (Performance Team 4)

## --- Phase 1: Assignment 2 (PoC) ---

Status Snapshot (2026-04-05)
- Team 4 Phase 1 scope: Completed
- Remaining items in this file under Phase 2 are future backlog

### Setup
- Done: k6-based scripts and results are present in `performance/Scripts` and `performance/Results`.
- Done: architecture/bottleneck analysis documented in `performance/PerformanceTestPlan.md` and `performance/README.md`.

### Performance Test Plan Document
- Done: plan created as `performance/PerformanceTestPlan.md`.
- Done: baseline parameters and scenarios documented.
- Done: authentication/bcrypt overhead explicitly analyzed.

### Script Development & Execution
- Done: login test script in `performance/Scripts/login-load.js`.
- Done: read test script in `performance/Scripts/get-items-load.js`.
- Done: write test script in `performance/Scripts/post-items-load.js`.
- Done: result exports captured in `performance/Results/*.json`.

### Summary of Findings
- Done: metrics and findings recorded in `performance/README.md`.
- Done: recommendations documented (indexing, auth optimization, concurrency handling).

### Documentation & Demo
- Done: performance execution steps and findings included in `performance/README.md`.
- Done: summary artifacts included in repository for deliverables.

## --- Phase 2: Final Project ---

### Advanced Scalability & Tuning
- **MongoDB Indexing Verification:** Following the Phase 1 recommendations, verify and implement compound indices within Mongoose on critical fields (like `{ user: 1, purchased: 1 }`). Verify the performance metric increase.
- **Data Volume Stress Test:** Construct a script that dynamically seeds the MongoDB database with 50,000+ mock users and 200,000+ grocery items to test the true behavior of the new `GET /items` querying capability in a simulated big-data environment.

### Production Environment Analysis
- Adapt and point the `k6`/`autocannon` scripts away from the `localhost` environment and direct them to the actual *Deployed Remote Database/API Servers* (e.g., Render, Heroku) to analyze true network latency and remote DB read/write speeds.
- Set up continuous Performance Check scripts inside the CI/CD Pipeline. Fail PR runs if endpoint Response Time exceeds `500ms`.
