# TODO (Performance Team 4)

## --- Phase 1: Assignment 2 (PoC) ---

### Setup
- Ensure load testing tools (`autocannon`, `k6`, or `JMeter`) are installed in the `performance/` directory.
- Review the new Mongoose/MongoDB backend architecture over the previous SQLite approach and identify potential bottlenecks (e.g., connection pooling, index usage).

### Performance Test Plan Document
- Create a formal Performance Test Plan (`performance/Performance_Test_Plan.md`).
- Define the baseline parameters you intend to test (e.g., simulating 50-100 concurrent users accessing lists simultaneously).
- Detail scenarios testing the overhead of the new Authentication flow (`bcrypt` hashing is historically CPU intensive under load).

### Script Development & Execution
- Write a basic load test script that hits the `POST /api/auth/login` endpoint to gather a token.
- Write a script that hits `GET /api/items` with the retrieved token to measure read throughput on MongoDB.
- Write a script targeting database writes (`POST /api/items`).
- Execute these load tests against the locally running server.

### Summary of Findings
- Monitor system resources (CPU, Memory, MongoDB connections) during execution.
- Record key metrics: Requests per second, Median Response Time, 95th Percentile Response Time, Error Rate.
- Provide a summary of findings explaining how MongoDB handled the load compared to the baseline expectations.
- Create actionable recommendations for any found performance degradation (e.g., "Add MongoDB indexes to user fields" or "Increase Node.js thread pool").

### Documentation & Demo
- Update README documentation detailing how to execute the performance test script.
- Provide the generated Summary of Findings as part of the assignment deliverables.

## --- Phase 2: Final Project ---

### Advanced Scalability & Tuning
- **MongoDB Indexing Verification:** Following the Phase 1 recommendations, verify and implement compound indices within Mongoose on critical fields (like `{ user: 1, purchased: 1 }`). Verify the performance metric increase.
- **Data Volume Stress Test:** Construct a script that dynamically seeds the MongoDB database with 50,000+ mock users and 200,000+ grocery items to test the true behavior of the new `GET /items` querying capability in a simulated big-data environment.

### Production Environment Analysis
- Adapt and point the `k6`/`autocannon` scripts away from the `localhost` environment and direct them to the actual *Deployed Remote Database/API Servers* (e.g., Render, Heroku) to analyze true network latency and remote DB read/write speeds.
- Set up continuous Performance Check scripts inside the CI/CD Pipeline. Fail PR runs if endpoint Response Time exceeds `500ms`.
