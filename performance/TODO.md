# TODO (Performance Team 4)

## Setup
- Initialize the `performance/` folder.
- Install necessary load testing tools (e.g., `npm install --save-dev autocannon` or configure a tool like k6 or JMeter).
- Establish the baseline performance criteria defined in the PRD (Support at least 50 concurrent users, API response time under 200ms).
- Create performance test script placeholders for read-heavy and write-heavy workloads.

## Core Development
- Write a load test scenario targeting `GET /api/items` to simulate 50 concurrent users fetching the grocery list.
- Write a load test scenario targeting `POST /api/items` to simulate bursts of simultaneous insertions.
- Write load test scenarios for modifying the records (`PUT` / `PATCH`) and `DELETE` events, focusing on concurrent transactions causing locks.

## Integration
- Run the developed baseline traffic simulation against the locally active backend server.
- Monitor console outputs, application stability, and memory/CPU exhaustion.
- Measure the median and 95th percentile response times, verifying they stay beneath the 200ms threshold during peak test intervals.

## Testing / Validation
- Pinpoint and log specifically which API endpoints demonstrate slow down under stress.
- Watch meticulously for specific SQLite concurrency faults (like `SQLITE_BUSY: database is locked`) that may occur on concurrent writes.
- Construct actionable optimization suggestions for the Backend team (e.g., database indexing or caching recommendations) if delays exceed the 200ms SLA.

## Finalization
- Produce a structured Performance Report exhibiting the final Response Times, Requests Per Second (Throughput), and measured Error Rates.
- Compile any provided recommendations targeting bottleneck areas within the backend API.
- Refine load testing scripts so they can be smoothly re-run periodically via a consolidated CLI command (e.g., `npm run perf-test`).
