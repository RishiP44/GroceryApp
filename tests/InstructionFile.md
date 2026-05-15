# InstructionFile: Getting Started & Team Contributions

Welcome! This guide is for new contributors and reviewers. It explains how to get the Grocery Shopping List Application running, what each team worked on, and how to navigate the project folders.

---

## 1. Professor & Teams
- **Product / Full-Stack Lead:** Professor
- **Team 1:** Backend Development
- **Team 2:** Frontend Development
- **Team 3:** Testing & Quality Assurance
- **Team 4:** Performance & Load Testing

---

## 2. Table of Contents
1. Professor & Teams
2. Table of Contents
3. How to Make the App Running
4. Team 1: Backend (backend/)
5. Team 2: Frontend (frontend/)
6. Team 3: Tests (tests/)
7. Team 4: Performance (performance/)

---

## 3. How to Make the App Running

1. **Install Node.js** (https://nodejs.org/)
2. **Clone the repository** and open the project folder (`A2/`) in VS Code or your editor.
3. **Install dependencies:**
  - Open a terminal in the `A2/` folder and run:
    ```sh
    npm install
    ```
4. **Start MongoDB:**
  - Use a local MongoDB instance or cloud MongoDB (e.g., MongoDB Atlas).
5. **Start the app:**
  - In the `A2/` folder, run:
    ```sh
    npm run dev
    ```
  - This command will start the backend server and serve the UI automatically. If port 3000 is available, the app will run on that port.
6. **Open the app in your browser:**
  - Go to [http://localhost:3000](http://localhost:3000) in your browser. The UI will load and you can use the program directly—no need to open the backend or frontend folders separately.
7. **Test the app:**
  - Register, log in, and add grocery items using the browser UI.

---

## 4. Team 1: Backend (backend/)
- Implements the RESTful API and all server-side logic.
- **Key files & folders:**
  - `server.js`: Main entry point. Sets up Express, connects to MongoDB, configures middleware, and registers API routes.
  - `config/`: Contains configuration files:
    - `appConfig.js`: App settings (port, secrets, etc.)
    - `database.js`: MongoDB connection logic
  - `middleware/`: Middleware functions:
    - `authRequired.js`: Protects routes using JWT authentication
    - `requestLogger.js`: Logs requests and errors
  - `models/`: Mongoose schemas/models:
    - `User.js`: User accounts
    - `Task.js`: Grocery items
  - `utils/`: Helper utilities:
    - `auth.js`: JWT token utilities
    - `asyncHandler.js`: Async error handling
  - `logs/`: Stores access and error logs
- **Responsibilities:**
  - User registration, login, and authentication (JWT)
  - CRUD operations for grocery items
  - Data validation and error handling
  - Logging and security

---

## 5. Team 2: Frontend (frontend/)
- Builds the user interface and handles all client-side logic.
- **Key files & folders:**
  - `index.html`: Main HTML file and entry point
  - `app.js`: Handles UI events, renders tasks, manages authentication state
  - `services/api.js`: Handles API calls to the backend
  - `styles/main.css`: Application styling
  - `tests/`: Frontend test scripts
- **Responsibilities:**
  - User registration and login forms
  - Displaying and managing grocery items
  - Communicating with backend API
  - Managing authentication tokens and UI state
  - Responsive and user-friendly design

---

## 6. Team 3: Tests (tests/)
- Ensures the application works as intended through automated and manual testing.
- **Key files & folders:**
  - `unit_test/`: Automated unit tests for backend logic
  - `Functional_Test_Report.md`: Functional test execution evidence
  - `SPRINT4-TEST-REPORT.md`: Sprint 4 test results
  - `TESTING-GUIDE.md`: Instructions for running UI, terminal, and Postman tests
  - `api-smoke.ps1`: PowerShell script for API smoke testing
  - `PostmanOwnershipTests.collection.json`: Postman collection for API tests
- **Responsibilities:**
  - Write and run unit, integration, and functional tests
  - Document test plans and results
  - Provide guides for new testers

  - Ensure quality and reliability

---

### How to Run and Test Team 3's Work

#### 1. UI, Terminal, and Postman Testing
See `TESTING-GUIDE.md` for step-by-step instructions on:
- Testing the app through the browser UI
- Running API tests in the terminal (PowerShell)
- Using Postman for direct API testing

#### 2. PowerShell API Smoke Test (`api-smoke.ps1`)
- **What it does:** Runs a full functional test of the backend API, including registration, login, item CRUD, ownership enforcement, and error handling.
- **How to run:**
  1. Start the app (`npm run dev` in A2/)
  2. Open PowerShell in the `A2/tests/` folder
  3. Run:
     ```powershell
     ./api-smoke.ps1
     ```
- **What to expect:** The script prints PASS/FAIL for each critical API feature. All tests should pass if the backend is working correctly.

#### 3. Postman Collection (`PostmanOwnershipTests.collection.json`)
- **What it does:** Contains a set of API requests for manual or automated testing of authentication, item CRUD, and ownership rules.
- **How to use in Postman:**
  1. Import the collection into Postman
  2. Set the base URL to `http://localhost:3000`
  3. Run requests for register, login, and item operations
- **How to automate with Newman:**
  1. Make sure Newman is installed (`npm install --save-dev newman`)
  2. Run:
     ```sh
     npm run test:api
     ```
  3. See `Newman-Automation/API_Test_Automation_Setup_Guide.md` for full automation setup

#### 4. Newman Automation (`Newman-Automation/API_Test_Automation_Setup_Guide.md`)
- **What it does:** Explains how to automate Postman API tests using Newman and npm scripts for consistent, repeatable testing.
- **How to use:**
  - Follow the guide to set up and run automated API tests with one command (`npm run test:api`)
    1. Installed Newman
        Newman was added as a dev dependency to the project:
        ```
        npm install --save-dev newman
        ```
  
    2. Added npm Script for API Testing
        A script was added to `package.json` (root project folder) to run the Postman collection using Newman:
        ```
        "scripts": {
        ...existing scripts...
        "test:api": "newman run A2/tests/PostmanOwnershipTests.collection.json"
        }
        ```

    3. Running the API Tests
        To execute the API tests:
        1. Ensure the backend server is running (see below).
        2. In the project root, run:
        ```
        npm run test:api
        ```

    4. Backend Server Startup
        Navigate to the backend directory and start the server:
        ```
        cd A2/backend
        node server.js
        ```


    5. Troubleshooting
        - If tests fail, ensure the backend server is running and accessible.
        - Check that the Postman collection path is correct: `A2/tests/PostmanOwnershipTests.collection.json`.
        - If Newman is not found, reinstall with `npm install --save-dev newman`.
    
    - All team members should use `npm run test:api` for consistent API test execution.

#### 5. Unit Test Evidence (`unitTests/`)
- **What it contains:**
  - `jsonTest/` and `normalTest/`: Screenshots of Postman and API test results for proof of test execution and coverage
  - Example files: `S4-Postman-Login-UserA.png`, `S4-Postman-Register.png`, etc.
- **Review resources:**
  - Review screenshots for evidence that all major features and edge cases were tested and passed

---

For all test instructions, troubleshooting, and expected results, always start with `TESTING-GUIDE.md`.

---

## 7. Team 4: Performance (performance/)
- Tests the system's performance and scalability.
- **Key files & folders:**
  - `Scripts/`: Automated load, spike, and endurance test scripts
  - `Results/`: JSON files with test results and metrics
  - `PerformanceTestPlan.md`: Performance testing strategy and scenarios
  - `README.md`: Performance test instructions and findings
  - `TODO.md`: Performance test backlog
- **Responsibilities:**
  - Simulate user load and analyze system behavior
  - Identify bottlenecks and recommend improvements
  - Document performance findings

---

**Start here, follow the steps above, and refer to each section for more details. Welcome to the project!**
