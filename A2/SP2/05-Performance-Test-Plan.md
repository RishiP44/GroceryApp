# Sprint 2 Performance Test Plan

## 1. Objective
Define measurable performance targets for the Lab5 CRUD baseline so Team 3 has a realistic benchmark before moving to Sprint 3 enhancements.

## 2. Performance Goals

| Metric | Target Threshold | Notes |
|---|---|---|
| GET /api/items p95 latency | <= 200 ms | Local development machine |
| POST /api/items p95 latency | <= 250 ms | Includes validation and insert |
| PUT /api/items/:id p95 latency | <= 250 ms | Includes update and fetch cycle |
| DELETE /api/items/:id p95 latency | <= 200 ms | Simple delete path |
| Error rate under baseline load | < 1% | Excluding intentional 400 and 404 tests |

## 3. Workload Profiles
- Profile P1: Read-heavy browsing of the item list
- Profile P2: Mixed CRUD interaction with small payloads
- Profile P3: Validation failures and negative-case checks

## 4. Test Tooling and Method
Recommended tooling options:
- k6 for repeatable load generation
- Postman Collection Runner for lightweight baseline checks
- Browser refresh timing for rough UI validation

Method:
1. Warm-up run for 1 to 2 minutes.
2. Baseline steady load run for 3 to 5 minutes.
3. Capture response-time percentiles, throughput, and errors.
4. Repeat the run three times and compare median values.
5. Record anything that exceeds the thresholds.

## 5. Environment and Data Setup
- Run backend in development mode with the SQLite database present
- Ensure the list contains representative test items
- Keep the machine free from heavy background tasks during measurement

## 6. Acceptance Criteria
- CRUD baseline meets the threshold values above.
- No unrecovered server failure occurs during the test.
- Results are documented with timestamp, workload, and tool used.

## 7. Risks and Mitigation
- Risk: local machine noise skews metrics
  - Mitigation: repeat each scenario and use median values
- Risk: small dataset makes tests unrealistically fast
  - Mitigation: seed enough items for a stable read set
- Risk: browser timing is inconsistent
  - Mitigation: prefer k6 or Postman for numeric evidence

## 8. Sprint 3 Execution Plan
1. Capture baseline metrics for the Lab5 CRUD app.
2. Use the results to justify later modular refactoring.
3. Add any missing performance-related issues to the backlog.
4. Re-run the same tests after Sprint 3 changes.

## Evidence and Assumptions
- Evidence: The Lab5 backend is simple enough to benchmark with low tooling overhead.
- Assumption: Sprint 2 needs planning-level performance targets, not a full production benchmark suite.
