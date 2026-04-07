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
- Run login test
k6 run performance/Scripts/login-load.js

- Run GET items test
k6 run performance/Scripts/get-items-load.js

- Run POST items test
k6 run performance/Scripts/post-items-load.js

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

## Conclusion
    Read and write endpoints perform well under load
    Login endpoint is the main bottleneck in the system

## Recommendations
    Add indexing on email field in MongoDB
    Optimize login query performance
    Reduce bcrypt cost factor for testing
    Implement caching or token reuse
    Improve handling of concurrent authentication requests