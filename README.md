# Grocery Shopping List App 🛒

Welcome to the central repository for the Grocery Shopping List application! 

This repository is being developed in phases, evolving from a simple in-memory MVP (Lab 5) to a secure MongoDB-backed application (Assignment 2), culminating in our comprehensive **Final Project**. 

---

## 👥 Our Teams 

**Product / Full-Stack Lead**: Prof Risvan

* **Team #1 (Backend / Database Engineering)**: Luca Beumer (SM), Bennet Ireland, Sebastian Sell
* **Team #2 (Frontend / UX Engineering)**: Rishi Patel (SM), Pham LeVy, Sahal Museji Tai
* **Team #3 (Quality & DevOps - Functional):** Meet Ahalpara (SM), Devangbhai Pandit, Samarth Patel, Pratik Hirapara
* **Team #4 (Quality & DevOps - Performance):** Tharindya Anjalika, Tharuka Dasun, Adama Adamou (SM), Quan Ngo

---

## 🚀 Phase 1: Assignment 2 (Node.js PoC)
Assignment 2 is a crucial **Proof of Concept (PoC)** modernization phase. We are migrating our initial Lab 5 base (which used SQLite) to a robust MongoDB database, while adding real authentication, rigorous logging, and comprehensive testing.

### Team-Wise Breakdown (Assignment 2)
* **Team 1 (Backend)**: 
  * Replace the in-memory/SQLite database with MongoDB using `mongoose`.
  * Create `User` models and `Task` (Grocery Item) models.
  * Implement custom API logging middleware (tracking timestamps, methods, URLs, status codes, and users) alongside error logging mechanisms.
* **Team 1/2 (Backend / Frontend Integration)**: 
  * Add user Registration and Login endpoints returning JWT tokens.
  * Enforce **Task Ownership** (A user can *only* manage their own list).
* **Team 3 (Testing - Functional)**: 
  * Build a functional Test Plan covering Registration, Login, CRUD operations, and ownership validation.
  * Execute test scenarios and record execution evidence.
* **Team 4 (Testing - Performance)**: 
  * Formulate a Performance Test Plan mapping out load tests on the migrated MongoDB routes.
  * Execute a basic load test mapping application bottlenecks and summarising the findings.

---

## 🏆 Phase 2: Final Project (Sprint 3)
The ultimate goal of the Final Project is to take the secure, multi-user MongoDB PoC validated in Assignment 2, and polish it into a fully functional product matching our original Product Requirements Document (PRD).

### Team-Wise Breakdown (Final Project)
* **Teams 1 & 2 (Development)**: 
  * Confidently merge the Assignment 2 branch into `main`.
  * Clean up UI states, loading spinners, responsive designs, and integrate any outstanding PRD capabilities (like category filtering, shared lists if applicable).
* **Teams 3 & 4 (Quality Assurance)**: 
  * Automate the functional testing suites to run continuously.
  * Supply final sign-offs validating the completed API contract and production performance SLA (Service Level Agreements).

---

## ⚙️ Setup & Installation Instructions

To set up the application locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/GroceryApp.git
   cd GroceryApp/backend
   ```
2. **Install Backend Dependencies:**
   ```bash
   npm install
   ```
3. **Environment Setup:**
   Create a `.env` file inside the `/backend` directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/groceryapp
   JWT_SECRET=your_super_secret_key
   ```
4. **Start the Infrastructure:**
   - Ensure MongoDB is running on your machine (or provide a cloud Atlas URI).
   - Start the backend server: `npm run dev`
5. **Open the Frontend:**
   Navigate to `http://localhost:3000` (or your configured port) in your browser.

---

## 🔌 API Documentation Examples

Below are a few core API endpoints updated for Assignment 2.

### 1. Register a User
- **Method:** `POST /api/auth/register`
- **Body:** `{ "username": "alice", "password": "password123" }`
- **Response:** `201 Created`

### 2. Login a User
- **Method:** `POST /api/auth/login`
- **Body:** `{ "username": "alice", "password": "password123" }`
- **Response:** `200 OK`, returns `{ "token": "ey..." }`

### 3. Fetch My List (Requires Auth)
- **Method:** `GET /api/items`
- **Headers:** `Authorization: Bearer <your_jwt_token>`
- **Response:** `200 OK`, returns only the items tied to your specific User ID.

---

## 📊 Logging & Testing Explanations
- **API Logging**: Every incoming request flows through our custom Logger Middleware. It securely outputs the HTTP method, targeted URL, the time it was received, the resulting Status Code, and the authenticated user's ID to keep an audit trail of actions.
- **Error Tracking**: Application crashes or unhandled promise rejections are reliably caught and recorded to prevent silent server failures.
- **Testing Approach**: Team 3 relies on Functional API interaction tests (via supertest/vitest) to prove business logic invariants (e.g. User A physically cannot edit User B's list). Team 4 utilizes concurrent stress-testing scripts (like autocannon/k6) ensuring the jump to MongoDB still comfortably handles our required concurrent user goals.
