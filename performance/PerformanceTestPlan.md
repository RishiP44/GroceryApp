#
#
# Performance Test Plan
**Project:** Grocery Shopping List API  
**Assignment:** A2 – Proof of Concept (Phase 1)  
**Author:** Performance Team (Team 4)  
**Date:** 2026-04-02  
**Branch:** minhquan-performance  

---

## 1. Introduction & Goals

This document defines the formal performance test plan for the Grocery Shopping List backend API. The primary purpose is to establish measurable baselines and identify bottlenecks introduced by two major architectural changes in A2:

1. **Database migration** from SQLite to MongoDB (via Mongoose, with a `mongodb-memory-server` fallback).
2. **Authentication flow** using `bcryptjs` password hashing (cost factor 10), which is historically CPU-intensive under concurrent load.

### Goals
- Measure throughput and latency of key API endpoints under realistic concurrent load (50–100 users).
- Identify whether bcrypt hashing on `POST /api/auth/login` degrades response time under load.
- Establish a documented baseline for future Phase 2 comparisons (indexed MongoDB, deployed environment).

### Acceptance Criteria (Pass/Fail Thresholds)
| Metric                      | Target                              |
|-----------------------------|------------------#------------------|
| p95 Response Time           | < 500 ms                           |
| Median Response Time        | < 200 ms                           |
| Error Rate (4xx/5xx)        | < 1%                               |
| Throughput (read endpoints) | > 100 req/s at 50 concurrent users |

---

## 2. System Under Test

### Application
- **Runtime:** Node.js (ESM), Express 5
- **Database:** MongoDB via Mongoose; falls back to `mongodb-memory-server` (persistent, stored in `data/mongodb-fallback/`) if no `MONGO_URI` env var is set
- **Auth:** JWT (`jsonwebtoken`, 7-day expiry); passwords hashed with `bcryptjs` at cost factor **10**
- **Port:** 3000 (default, configurable via `PORT` env var)

### Endpoints Under Test
| Method | Route                   | Auth Required    | Notes                               |
|--------|-------------------------|------------------|-------------------------------------|
| `POST` | `/api/auth/login`       | No               | bcrypt.compare on every request-    |-        |                         |                  |primary CPU concern                  |
| `POST` | `/api/auth/register`    | No               | bcrypt.hash at cost 10              |
| `GET`  | `/api/items`            | Yes (Bearer JWT) | MongoDB find + sort; supports       |-        |                         |                  |`?purchased=0/1` filter              |
| `POST` | `/api/items`            | Yes (Bearer JWT) | MongoDB document insert             |
| `PATCH`| `/api/items/:id/toggle` | Yes (Bearer JWT) | MongoDB findById + save (2 DB ops)  |

### Known Bottleneck: bcrypt Under Concurrency
`bcryptjs` operations run on the Node.js thread pool (libuv, default 4 threads). At cost factor 10, a single `bcrypt.compare` takes approximately 60–100 ms on typical hardware. With 50+ concurrent login requests, the thread pool saturates, causing requests to queue. This is the primary scenario this plan targets.

---

## 3. Test Scenarios

### Scenario 1 — Baseline Read (GET /api/items)
- **Objective:** Measure MongoDB read throughput with authenticated users.
- **Endpoint:** `GET /api/items`
- **Setup:** Pre-create 1 test user and seed 20 grocery items for that user. Obtain a JWT token before the test run.
- **Load:** 50 concurrent users, 30-second duration, 10-second ramp-up.
- **Pass Criteria:** p95 < 500 ms, error rate < 1%.

### Scenario 2 — Auth Login Under Load (POST /api/auth/login)
- **Objective:** Measure the impact of bcrypt CPU saturation under concurrent login requests.
- **Endpoint:** `POST /api/auth/login`
- **Setup:** Pre-create 1 shared test user (`loadtest@example.com` / `password123`).
- **Load:** 50 concurrent users, 30-second duration, no ramp-up (instant spike to stress the thread pool).
- **Pass Criteria:** p95 < 500 ms, error rate < 1%.
- **Expected finding:** Response times will likely exceed the target — this is intentional and documents the known bcrypt bottleneck.

### Scenario 3 — Write Throughput (POST /api/items)
- **Objective:** Measure MongoDB write performance under concurrent load.
- **Endpoint:** `POST /api/items`
- **Setup:** Use a pre-obtained JWT token. Each request creates a unique grocery item.
- **Load:** 50 concurrent users, 30-second duration, 10-second ramp-up.
- **Pass Criteria:** p95 < 500 ms, error rate < 1%.

### Scenario 4 — Mixed Realistic Workload
- **Objective:** Simulate realistic app usage (most users browse, few write, occasional login).
- **Traffic mix:**
  - 70% `GET /api/items`
  - 20% `POST /api/items`
  - 10% `POST /api/auth/login`
- **Load:** 100 concurrent virtual users, 60-second duration, 15-second ramp-up.
- **Pass Criteria:** Overall p95 < 500 ms, error rate < 1%.

---

## 4. Baseline Parameters

| Parameter                 | Value                                                         |
|---------------------------|---------------------------------------------------------------|
| Concurrent users (low)    | 50                                                            |
| Concurrent users (medium) | 100                                                           |
| Concurrent users (stress) | 200                                                           |
| Test duration             | 30 seconds (single-scenario), 60 seconds (mixed)              |
| Ramp-up time              | 10 seconds (skipped for Scenario 2 spike test)                |
| bcrypt cost factor        | 10 (hardcoded in `backend/server.js`)                         |
| JWT token expiry          | 7 days (tokens obtained once before each run, reused)         |
| Pre-seeded items per user | 20                                                            |
| MongoDB connection        | Local fallback (`data/mongodb-fallback/`) or `MONGO_URI` env  |

---

## 5. Metrics & Collection Method

### Primary Metrics (captured by load testing tool)
| Metric             | Description                                                  |
|--------------------|--------------------------------------------------------------|
| **Req/s**          | Total requests completed per second (throughput)             |
| **Median latency** | 50th percentile response time                                |
| **p95 latency**    | 95th percentile — 95% of requests completed within this time |
| **p99 latency**    | 99th percentile — captures worst-case outliers               |
| **Error rate**     | Percentage of non-2xx responses                              |
| **Total requests** | Total requests sent during the run                           |

### System Resource Metrics (captured manually during each run)
| Metric                  | How to Capture                                                  |
|-------------------------|-----------------------------------------------------------------|
| **CPU usage (%)**       | Windows Task Manager → node.exe process, or `Get-Process node`  |-                         |in PowerShell                                                    |
| **Memory (MB)**         | Task Manager or `process.memoryUsage()` via a `/api/health`     |-                         |extension                                                        |
| **MongoDB connections** | `db.serverStatus().connections` via `mongosh` during the test   |

### Results Format
All results will be recorded in `performance/results/` as plain text or JSON output from the tool, with a corresponding entry in the Summary of Findings document.

---

## 6. Tool & Environment Setup

### Selected Tool: `autocannon`
`autocannon` is chosen over `k6` or `JMeter` for Phase 1 because:
- It is an npm package requiring no external install beyond `npm install autocannon`.
- It integrates naturally with the Node.js ecosystem.
- Output (req/s, latency percentiles, error rate) directly matches the metrics required.

Install:
```bash
cd A2/performance
npm install autocannon
```

### Test Environment
| Item                | Value                                                            |
|---------------------|------------------------------------------------------------------|
| Base URL            | `http://localhost:3000`                                          |
| Database            | MongoDB Memory Server fallback (local, `data/mongodb-fallback/`) |
| Server started with | `node backend/server.js` from `A2/` directory                    |
| Pre-test state      | Server freshly started, seed data present (`seed@example.com`)   |

### Environment Notes
- Tests must be run against a **locally running server** — not production.
- Close other heavy applications during test runs to reduce CPU noise.
- Record your machine's CPU model and core count in the results for reproducibility.
- The fallback MongoDB Memory Server is in-process; production MongoDB would show different latencies (to be tested in Phase 2).

---

## 7. Known Risks & Expected Bottlenecks

### Risk 1 — bcrypt Thread Pool Saturation (HIGH)
- **Cause:** `bcryptjs.compare()` and `bcryptjs.hash()` use libuv worker threads. Node.js defaults to 4 threads. At 50 concurrent login requests, all 4 threads are occupied with bcrypt work, causing all remaining requests to queue.
- **Expected impact:** `POST /api/auth/login` p95 will likely exceed 500 ms at 50+ concurrent users.
- **Mitigation to recommend:** Reduce bcrypt cost factor to 8 for non-sensitive environments, or pre-hash tokens; for production, consider offloading auth to a dedicated service or increasing `UV_THREADPOOL_SIZE`.

### Risk 2 — MongoDB Memory Server Overhead (MEDIUM)
- **Cause:** The fallback uses `mongodb-memory-server`, which runs an actual `mongod` binary in-process. Performance characteristics differ from a standalone MongoDB instance.
- **Expected impact:** Results from this environment are not directly comparable to a deployed MongoDB Atlas or remote instance.
- **Mitigation:** Results are labeled as "local fallback" baseline; Phase 2 will repeat against a real deployed DB.

### Risk 3 — Missing MongoDB Indexes (MEDIUM)
- **Cause:** `Task.find({ ownerUserId: req.user.id })` (used in `GET /api/items`) will perform a collection scan if no index exists on `ownerUserId`.
- **Expected impact:** Latency grows linearly with item count per user.
- **Mitigation to recommend:** Add a MongoDB index on `{ ownerUserId: 1, purchased: 1 }` in the Mongoose schema (Phase 2 recommendation).

### Risk 4 — Single-User Token Reuse (LOW)
- **Cause:** Scenarios 1 and 3 reuse a single JWT, meaning all concurrent requests hit the same user's data. This may cause MongoDB write contention on the same documents.
- **Mitigation:** Acceptable for Phase 1 baseline. Phase 2 will use per-user tokens with the seeded dataset.

---

## 8. Out of Scope (Phase 1)

- Remote/deployed environment testing (Render, Heroku) — Phase 2.
- CI/CD pipeline integration — Phase 2.
- MongoDB compound index verification — Phase 2.
- Stress test with 50,000+ seeded users — Phase 2.
- Frontend performance (page load, bundle size) — not part of this team's scope.
