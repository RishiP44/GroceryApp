# Performance Testing Overview

## Purpose
This folder contains all assets related to performance and load testing for the application. It is designed to ensure the system meets required performance benchmarks, handles expected user loads, and remains stable under stress and endurance scenarios.

## Structure & Flow

1. **Test Scripts: `Scripts/`**
   - Automated load and stress test scripts (JavaScript)
   - Files: `endurance-test.js`, `get-items-load-sprint4.js`, `login-load-sprint4.js`, `post-items-load-sprint4.js`, `spike-test.js`
   - Simulate various user behaviors and load patterns against the backend API

2. **Test Results: `Results/`**
   - JSON summary files for each test scenario
   - Files: `endurance-summary.json`, `get-items-summary.json`, `login-summary.json`, `post-items-summary.json`, `spike-summary.json`
   - Store metrics such as response times, throughput, error rates, and system resource usage

3. **Documentation**
   - `PerformanceTestPlan.md`: Describes the performance testing strategy, objectives, scenarios, and acceptance criteria
   - `README.md`: (This file) Explains the structure and usage of the performance testing suite
   - `TODO.md`: Tracks pending performance test tasks and improvements

## Test Execution Flow Example

1. **Select a test script** from the `Scripts/` folder (e.g., `spike-test.js`)
2. **Run the script** using Node.js or a load testing tool (e.g., k6)
3. **Monitor system performance** during test execution
4. **Review results** in the `Results/` folder and analyze metrics
5. **Document findings** and recommendations in `PerformanceTestPlan.md` or `README.md`

## Key Features
- Covers endurance, spike, and load testing scenarios
- Automated scripts for repeatable, consistent testing
- JSON-based results for easy analysis and reporting
- Clear documentation and planning for performance QA
- Supports continuous improvement via TODO tracking

---

For detailed test scenarios and execution instructions, see the PerformanceTestPlan.md and scripts in the Scripts/ folder.

---

# Performance Setup

## Tool
The chosen load testing tool is k6.

## Verify tool installation
- Run:
k6 version

## Project structure
- performance/scripts -> load test scripts
- performance/results -> exported test results
- performance/README.md -> setup notes and usage instructions

## Base URL
http://localhost:3000

## Confirmed endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/items
- POST /api/items

## Authentication note
GET /api/items and POST /api/items require a Bearer token from login.

## Backend review notes
- The project now uses Mongoose + MongoDB instead of SQLite.
- Login route is a likely bottleneck:
    MongoDB lookup
    bcrypt password comparison
- GET /api/items:
    Performance depends on filtering + sorting (indexing matters)
- POST /api/items:
    Lightweight operation (simple insert)
- Uses mongodb-memory-server:
    May affect consistency of performance results

## Local run
- Start the backend before performance testing:
npm run dev

## Running Performance Tests
### Sprint 3
- Run login test
k6 run performance/Scripts/login-load.js

- Run GET items test
k6 run performance/Scripts/get-items-load.js

- Run POST items test
k6 run performance/scripts/post-items-load.js

### Sprint 4
- Run login test
k6 run performance/scripts/login-load-sprint4.js

- Run GET items test
k6 run performance/scripts/get-items-load-sprint4.js

- Run POST items test
k6 run performance/scripts/post-items-load-sprint4.js

- Run Spike test
k6 run performance/scripts/spike-test.js

- Run Endurance test
k6 run performance/scripts/endurance-test.js



- Export results example
k6 run performance/Scripts/get-items-load.js --summary-export=performance/Results/get-items-summary.json

## Summary of Findings

### Threshold Evaluation

Target thresholds used for Assignment 2:
- p95 latency < 500 ms
- error rate < 1%

Pass/fail summary from current result files:
- `GET /api/items`: near target; p95 is slightly above goal (~517 ms).
- `POST /api/items`: pass.
- `POST /api/auth/login`: fail under high concurrency (high p95 and higher error rate).

Environment note:
- Results were collected on local environment and should be treated as baseline evidence, not production SLA.


## GET /api/items
    Total Requests: 4184
    Average Response Time: ~103 ms
    95th Percentile Response Time: ~517 ms
    Checks Success Rate: 100%
- Analysis
The GET items endpoint performs efficiently under load. Response times are low and stable, and all checks passed successfully.

- Conclusion
This endpoint is well optimized and does not present performance issues.

## POST /api/items
    Total Requests: 2385
    Average Response Time: ~4.6 ms
    95th Percentile Response Time: ~6.5 ms
    Checks Success Rate: 100%
- Analysis
The POST items endpoint performs extremely well with very low response times and no failures.

- Conclusion
This endpoint is highly efficient and not a bottleneck.

## POST /api/auth/login
    Total Requests: 684
    Failed Requests Rate: ~6.28%
    Average Response Time: ~6563 ms
    95th Percentile Response Time: ~14754 ms
    Checks Success Rate: ~93.85%
- Analysis
The login endpoint shows poor performance under load. Response times are very high, with many requests taking several seconds. The failure rate exceeds the acceptable threshold, and checks fall below the expected success rate.

- Conclusion
This confirms that the login route is the main bottleneck, likely due to:
    database lookup (MongoDB)
    bcrypt password comparison


## Performance Testing (Team 4 – Sprint 4)

Performance testing was conducted using k6 to evaluate system scalability and stability under load.

### Tests Performed
Load Test (Login, GET, POST)
Spike Test (sudden traffic increase up to 200 users)
Endurance Test (10-minute sustained load)

### Results Summary
Test	                Result	     Key Findings
Login Load Test	        ❌ Failed    High response time (~7s avg), some request failures
GET Items Load Test	    ✅ Passed	Fast response (~33ms avg), stable under load
POST Items Load Test	✅ Passed	Very fast (~4ms avg), 0% failures
Spike Test	            ✅ Passed	Handled 200 users, p95 ≈ 851ms
Endurance Test	        ✅ Passed	Stable for 10 minutes, no degradation

## Key Observations
The system performs very well for data operations (GET/POST).
The backend is stable under both spike and long-duration loads.
The login endpoint is the main bottleneck, with high latency and occasional failures under load.
No crashes were observed in successful tests; the system remained operational.

## Conclusion
The application demonstrates strong scalability and stability for core functionality, but requires optimization of the authentication (login) process to meet performance targets.