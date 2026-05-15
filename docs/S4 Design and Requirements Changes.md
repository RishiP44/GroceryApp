# 📘 S4 Design and Requirements Changes

**Project:** Grocery Shopping List Application
**Version:** 1.0
**Date:** April 9, 2026
**Sprint:** 4
**Document Purpose:** Log all changes made to design and requirements documents after Sprint 3 implementation analysis

---

## Overview

After analyzing the complete Sprint 3 implementation, several significant changes were identified between the original design documents and the actual implemented system. This document logs all the changes made to bring the design and requirements documents in sync with the implemented codebase.

The key findings from the analysis:

1. **Authentication System**: Implemented user registration, login, and JWT-based authentication (not in original PRD)
2. **Database Technology**: Changed from SQLite to MongoDB with Mongoose ODM
3. **Data Model**: Added User model and user-specific grocery items
4. **API Endpoints**: Added authentication endpoints and updated item endpoints with auth requirements
5. **Security**: Implemented JWT tokens, password hashing, and authorization middleware
6. **Architecture**: Updated to reflect actual backend structure and authentication flow

---

## Changes Made to Product Requirements Document (PRD)

### Status Update
- Changed status from "Draft" to "Updated after Sprint 3"

### Product Overview
- Added user registration and login to core features
- Updated problem statement to mention user accounts for personalization

### Goals & Objectives
- Added "Secure user authentication and authorization" to primary goals

### Target Users
- Changed from "No authentication required" to "Users must authenticate to access their personal grocery lists"

### Features (Functional Requirements)
- **Added new section**: 5.1 Authentication Features
  - User Registration (name, email, password)
  - User Login (email/password with JWT token)
  - User Session (persistent login with token storage)
- Updated 5.2 Core Features section numbering
- Updated "View Items" to be user-specific
- Added "All items" filter option
- Changed data persistence from SQLite to MongoDB

### System Scope
- Moved user authentication from "Out of Scope" to "In Scope"
- Updated database from local SQLite to MongoDB

### Constraints
- Updated database constraint from SQLite to MongoDB
- Added JWT authentication implementation note

### Future Enhancements
- Removed user authentication from future enhancements (now implemented)

---

## Changes Made to System Design Document

### Status Update
- Changed status from "Draft" to "Updated after Sprint 3"

### High-Level Architecture
- Updated flow to include JWT authentication: "User → Frontend → Backend API (with JWT auth) → Database → Backend → Frontend → User"

### Component Breakdown - Backend
- Updated structure to reflect actual implementation:
  ```
  backend/
  ├── server.js (main entry point with routes)
  ├── config/
  ├── middleware/
  ├── models/
  ├── utils/
  ```
- Updated key parts to match actual code structure

### Database Section
- Changed from SQLite table structure to MongoDB collections
- Added Users collection with authentication fields
- Added Tasks collection (grocery items) with ownerUserId reference
- Updated to Mongoose ODM terminology

### Data Flow
- Updated "Add Item" example to include user authentication

### API Interaction
- Added authentication endpoints to the example list
- Updated to mention JWT authentication for protected routes

### UI Design (High Level)
- Added "Auth Screens" section with login/register forms
- Updated main screen to show "user's grocery items"
- Added logout button

### State Management (Frontend)
- Added user authentication state management
- Updated to include JWT token and user info storage

### Security Considerations
- Added JWT token-based authentication
- Added password hashing with bcrypt
- Added authorization middleware for protected routes
- Added Bearer token security

---

## Changes Made to API Contract

### Status Update
- Changed status from "Draft" to "Updated after Sprint 3"

### Base Configuration
- Added authentication header requirement: `Authorization: Bearer <jwt_token>`

### API Endpoints
- **Added new section**: 5.1 Authentication Endpoints
  - POST /auth/register
  - POST /auth/login
  - GET /auth/me
- Renumbered item endpoints to 5.2-5.7
- Updated all item endpoints to require authorization header
- Added optional query parameter for GET /items filtering

### Data Model
- Updated Item object to use string IDs (MongoDB ObjectId)
- Changed quantity from string to number
- Added User object model

### Frontend Rules
- Added JWT token handling requirements
- Added authentication state management rules
- Added redirect requirements for invalid tokens

### Backend Rules
- Added JWT token validation requirements
- Added user association requirements
- Added password hashing requirements

---

## Changes Made to Tech Rules (Tech Stack Definition)

### Status Update
- Changed status from "Draft" to "Updated after Sprint 3"

### Tech Stack
- Changed Database from SQLite to "MongoDB with Mongoose ODM"

### Backend Rules - Structure
- Updated folder structure to match actual implementation

### Backend Rules - Rules
- Added JWT authentication
- Added bcrypt password hashing
- Added Mongoose data modeling
- Added user data association

### Database Rules
- Changed from SQLite to MongoDB/Mongoose
- Updated examples to show collections instead of tables
- Added ObjectId references
- Added Mongoose timestamp middleware

### API Rules
- Added JWT Bearer token authentication
- Added authentication endpoints to examples

---

## Implementation vs. Original Design Summary

| Aspect | Original Design | Implemented | Change Required |
|--------|----------------|-------------|----------------|
| Authentication | None | JWT-based | Major addition |
| Database | SQLite | MongoDB | Technology change |
| Data Model | Single items table | Users + Tasks collections | Schema change |
| API Endpoints | 5 item endpoints | 3 auth + 5 item endpoints | Added auth layer |
| Security | Basic validation | JWT, bcrypt, middleware | Security enhancement |
| User Experience | Anonymous | Personal accounts | UX change |

---

## Impact Assessment

### Positive Impacts
- **Security**: User data is now protected with authentication
- **Scalability**: MongoDB provides better scalability than SQLite
- **User Experience**: Personal grocery lists prevent data mixing
- **Maintainability**: Mongoose provides better data modeling

### Risks Addressed
- **Data Privacy**: User-specific data isolation
- **Concurrent Access**: MongoDB handles multiple users better
- **Future Growth**: Authentication foundation for enhancements

### Backward Compatibility
- API contract maintained for item operations
- Response formats consistent
- Frontend can adapt with authentication layer

---

## Validation Checklist

- [x] All documents updated to reflect Sprint 3 implementation
- [x] Authentication system fully documented
- [x] Database technology change documented
- [x] API contract includes all endpoints
- [x] Security considerations updated
- [x] Data models accurately represented
- [x] Team coordination maintained through documentation

---

## Next Steps

1. **Sprint 4 Testing**: Validate that all documented features work as specified
2. **Performance Testing**: Ensure MongoDB and authentication don't impact performance
3. **Documentation Review**: Have team review updated documents
4. **Integration Testing**: Confirm frontend works with authentication
5. **User Acceptance**: Validate that requirements meet user needs

---

## Conclusion

The Sprint 3 implementation significantly enhanced the original design by adding user authentication and upgrading to a more scalable database technology. All design and requirements documents have been updated to accurately reflect the current system state, ensuring that Sprint 4 testing and future development work from correct specifications.

This document serves as a complete log of all changes made to bring the documentation in sync with the implemented codebase.