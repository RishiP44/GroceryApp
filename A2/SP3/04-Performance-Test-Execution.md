# Sprint 3 Performance Test Execution

## 1. Test Objective
Measure whether the Sprint 3 implementation meets the baseline performance expectations defined in Sprint 2.

## 2. Performance Criteria Used
- GET /api/items p95 latency target: <= 200 ms
- POST /api/items p95 latency target: <= 250 ms
- PUT /api/items/:id p95 latency target: <= 250 ms
- DELETE /api/items/:id p95 latency target: <= 200 ms
- Error rate target under baseline load: < 1%

## 3. Test Method
- Run a small warm-up phase.
- Execute a short baseline workload.
- Record latency, throughput, and error counts.
- Compare recorded values with the expected thresholds.
- Repeat if results appear noisy or inconsistent.

## 4. Expected Tooling
- k6 or a similar lightweight load tool
- Postman Collection Runner for quick baseline validation
- Manual browser checks for service availability

## 5. Results Summary

| Metric | Target | Result | Status |
|---|---:|---:|---|
| GET /api/items p95 latency | <= 200 ms | To be recorded during execution | Pending |
| POST /api/items p95 latency | <= 250 ms | To be recorded during execution | Pending |
| PUT /api/items/:id p95 latency | <= 250 ms | To be recorded during execution | Pending |
| DELETE /api/items/:id p95 latency | <= 200 ms | To be recorded during execution | Pending |
| Error rate | < 1% | To be recorded during execution | Pending |

## 6. Analysis Notes
- The modular backend and MongoDB migration should support predictable baseline behavior.
- Any bottleneck discovered during execution should be linked to a backlog item and evaluated against implementation complexity.
- If the environment is underpowered, multiple runs should be used to reduce noise in the results.

## 7. Evidence Checklist
- Load test output or summary file
- Screenshot or export of latency and throughput metrics
- Notes on workload profile and tool used
- Comparison against threshold values

## 8. Evidence and Assumptions
- Evidence: Sprint 2 defined the numeric performance targets.
- Assumption: Exact metrics will be inserted once the performance run is completed.
