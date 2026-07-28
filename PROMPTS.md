# PROMPTS.md

This document contains all AI prompts used during development.

---

## Phase 0 - Project Planning

### Step 0.1 - Architecture Planning

**Prompt**

```text
You are a Senior Software Architect and Technical Lead.

I am building a production-ready Car Dealership Inventory System for a technical assessment.

IMPORTANT REQUIREMENTS

- Backend: Node.js + Express (JavaScript only, no TypeScript)
- Frontend: React + Vite + Tailwind CSS
- Database: MongoDB with Mongoose
- Authentication: JWT
- Password Hashing: bcrypt
- Testing: Jest + Supertest
- API Style: RESTful
- Architecture: Clean Architecture with Controller → Service → Repository pattern
- Follow SOLID principles
- Use ESLint and Prettier
- Environment Variables
- Proper Error Handling
- Proper Validation
- Production Ready

Project Features

Authentication

- Register
- Login
- JWT Authentication

Roles

- Admin
- Customer

Vehicles

- Add Vehicle
- Update Vehicle
- Delete Vehicle
- View Vehicles
- Search Vehicles

Inventory

- Purchase Vehicle
- Restock Vehicle

Vehicle Fields

- make
- model
- category
- price
- quantity

Frontend

- Login/Register
- Vehicle Dashboard
- Search
- Purchase
- Admin Dashboard

Testing

This project must follow Test Driven Development.

Write tests before implementation.

Follow Red → Green → Refactor.

Generate a complete project planning document including:

1. Functional Requirements
2. Non Functional Requirements
3. High Level Architecture
4. Folder Structure
5. Backend Architecture
6. Frontend Architecture
7. Database Design
8. Collections
9. Authentication Flow
10. API Overview
11. Error Handling Strategy
12. Validation Strategy
13. Security Best Practices
14. Logging Strategy
15. Testing Strategy
16. Git Branch Strategy
17. Git Commit Strategy
18. Deployment Strategy

Do NOT generate code.

Only produce professional architecture documentation.
```

---

## Phase 0 – Step 0.2

### Prompt

```text
You are a Senior Backend Architect.

I am building a production-ready Car Dealership Inventory System.

Tech Stack

- Node.js
- Express.js (JavaScript)
- MongoDB
- Mongoose
- JWT Authentication
- Jest + Supertest
- Clean Architecture
- REST API

The project follows Test Driven Development.

DO NOT WRITE IMPLEMENTATION CODE.

I only want backend design.

Design the complete backend specification.

Include the following:

1. MongoDB Collections

For each collection provide:
- Fields
- Data Types
- Required Fields
- Default Values
- Indexes
- Validation Rules

Collections:
- Users
- Vehicles

2. Relationships

Explain relationships between collections.

3. Mongoose Model Design

Explain what each schema should contain.

4. API Contract

Design every endpoint.

Authentication

POST /api/auth/register

POST /api/auth/login

Vehicles

POST /api/vehicles

GET /api/vehicles

GET /api/vehicles/search

PUT /api/vehicles/:id

DELETE /api/vehicles/:id

Inventory

POST /api/vehicles/:id/purchase

POST /api/vehicles/:id/restock

For every endpoint provide:

- Purpose
- Authentication Required
- User Role
- URL
- HTTP Method
- Request Body
- Request Parameters
- Query Parameters
- Success Response
- Error Responses
- HTTP Status Codes

5. Validation Rules

For every field provide validation rules.

6. Error Response Standard

Create a standard JSON response format for

Validation Errors

Authentication Errors

Authorization Errors

Not Found

Server Error

7. Success Response Standard

Design a common success response structure.

8. Pagination Design

How GET /vehicles should support pagination.

9. Search Design

How searching should work.

10. Security Considerations

11. API Versioning Strategy

12. Future Scalability Suggestions

Return the answer as professional API documentation.

No implementation code.
```

---

## Phase 0 – Step 0.3

### Prompt

```text
You are a Senior Software Engineer and Engineering Manager.

I am building a production-ready Car Dealership Inventory System.

Tech Stack

Backend
- Node.js
- Express.js (JavaScript)
- MongoDB
- Mongoose

Frontend
- React
- Vite
- Tailwind CSS

Testing
- Jest
- Supertest
- React Testing Library

Architecture
- Clean Architecture
- Controller → Service → Repository
- SOLID Principles

The project must follow Test Driven Development.

DO NOT WRITE ANY IMPLEMENTATION CODE.

Create a complete software development workflow document.

Include:

1. Project Folder Structure
2. Backend Folder Structure
3. Frontend Folder Structure
4. Naming Conventions
5. Coding Standards
6. TDD Workflow (Red → Green → Refactor)
7. Git Workflow
8. Git Commit Convention (Conventional Commits)
9. Branch Strategy
10. Testing Folder Organization
11. Test Naming Convention
12. Definition of Done (DoD)
13. Pull Request Checklist
14. Code Review Checklist
15. Logging Standards
16. Error Handling Standards
17. Environment Variable Strategy
18. Security Checklist
19. Performance Checklist
20. Development Workflow from Feature Request to Deployment

Return the answer as professional engineering documentation.

No implementation code.
```

## Phase 1 – Project Initialization

You are a Senior Full Stack Software Engineer.

We are building a production-ready Car Dealership Inventory System.

IMPORTANT

This project follows:

- Test Driven Development (TDD)
- Clean Architecture
- SOLID Principles
- REST API
- Conventional Commits

Tech Stack

Backend

- Node.js
- Express.js (JavaScript only)
- MongoDB
- Mongoose

Frontend

- React
- Vite
- Tailwind CSS

Testing

- Jest
- Supertest

Authentication

- JWT

Validation

- express-validator

Formatting

- ESLint
- Prettier

Environment

- dotenv

Package Manager

- npm

=====================================================

TASK

Initialize the complete project.

Do NOT implement any application features.

=====================================================

Create the following structure.

car-dealership-inventory/

backend/

frontend/

README.md

PROMPTS.md

=====================================================

BACKEND

Initialize package.json

Install

Dependencies

express

mongoose

dotenv

cors

helmet

morgan

jsonwebtoken

bcrypt

express-validator

cookie-parser

Development Dependencies

nodemon

eslint

prettier

jest

supertest

mongodb-memory-server

cross-env

Create npm scripts

start

dev

test

test:watch

lint

format

Create

backend/src

backend/src/config

backend/src/controllers

backend/src/services

backend/src/repositories

backend/src/routes

backend/src/models

backend/src/middleware

backend/src/utils

backend/src/constants

backend/src/errors

backend/src/validators

backend/tests

backend/tests/helpers

backend/tests/auth

backend/tests/vehicles

backend/tests/inventory

Create empty files

app.js

server.js

=====================================================

FRONTEND

Initialize using Vite React.

Install

react-router-dom

axios

@tanstack/react-query

react-hook-form

zod

react-hot-toast

tailwindcss

Create folders

components

pages

hooks

context

layouts

services

utils

routes

styles

assets

=====================================================

Create

.editorconfig

.gitignore

.env.example

backend/.env.example

frontend/.env.example

=====================================================

Configure

ESLint

Prettier

Tailwind

=====================================================

Do not create any routes.

Do not create authentication.

Do not create models.

Do not create controllers.

Do not create APIs.

Do not create React pages.

Only initialize the project.

=====================================================

Update README.md with

Project Overview

Tech Stack

Folder Structure

Getting Started

Development Process

=====================================================

Update PROMPTS.md

Add today's initialization prompt.

=====================================================

Return

1. Folder structure

2. Installed packages

3. Configuration summary

4. npm scripts

5. Files created

6. Any manual commands I should run.

Do not generate application logic.

---

## Phase 2 – Testing Infrastructure & Health Endpoint

### Prompt

```text
You are a Senior Software Engineer working on a production-ready MERN application.

Project:
Car Dealership Inventory System

Stack

Backend
- Node.js
- Express (JavaScript)
- MongoDB
- Mongoose

Testing
- Jest
- Supertest
- mongodb-memory-server

Architecture

Controller
↓

Service
↓

Repository

This project MUST follow Test Driven Development.

=====================================================

OBJECTIVE

Build the complete backend testing infrastructure.

This phase MUST contain proper RED → GREEN → REFACTOR commits.

=====================================================

Tasks

1.

Configure Jest for Node.js.

2.

Configure Supertest.

3.

Configure mongodb-memory-server.

4.

Create

tests/setup.js

that

- connects to in-memory MongoDB before tests
- clears database before each test
- disconnects after all tests

5.

Create

jest.config.js

6.

Update package.json scripts if needed.

7.

Create

GET /api/health

Return

HTTP 200

{
  "success": true,
  "message": "API is running"
}

This endpoint exists ONLY for verifying the testing setup.

=====================================================

TDD Workflow

STEP 1 (RED)

Write failing integration test for

GET /api/health

Verify

Status 200

Correct JSON

Run tests.

Tests must fail.

-----------------------------------------------------

Update PROMPTS.md

Append this AI prompt.

Update README.md

Add a section describing

Backend Testing Stack

=====================================================

Create Git Commit Automatically

Title

test: add health endpoint integration test

Body

Added the first failing integration test for the health endpoint as the initial
step of the Test Driven Development workflow.

Used ChatGPT to assist in generating the initial Jest and Supertest test structure.
The test cases were reviewed and validated manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

STEP 2 (GREEN)

Implement the minimum code required to make the health endpoint test pass.

Do NOT add unnecessary logic.

Run tests until they pass.

Update README if necessary.

Commit automatically.

Title

feat: implement health check endpoint

Body

Implemented the minimal health check endpoint required to satisfy the
existing integration test.

Used ChatGPT to assist with the initial Express route structure.
The implementation was reviewed and verified manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

STEP 3 (REFACTOR)

Review the testing setup.

Improve readability.

Extract reusable helpers if needed.

Do not change behaviour.

Run all tests again.

Commit automatically.

Title

refactor: improve backend testing setup

Body

Refactored the testing infrastructure to improve maintainability while
keeping all tests passing.

Used ChatGPT to review the testing configuration and suggest improvements.
All refactoring decisions were manually verified.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

Deliverables

Return

1. Files created

2. Files modified

3. Test results

4. Current coverage

5. Folder structure

6. Confirmation that all commits were created successfully

Do not implement authentication.

Do not implement business logic.

Only complete the testing infrastructure.
```

---

## Phase 3 – User Registration (TDD)

### Prompt

```text
You are acting as a Senior Backend Engineer working on a production-ready MERN application.

Project:
Car Dealership Inventory System

IMPORTANT

Follow:

- Test Driven Development (STRICT)
- Clean Architecture
- SOLID Principles
- Repository Pattern
- Conventional Commits

Tech Stack

- Node.js
- Express.js (JavaScript)
- MongoDB
- Mongoose
- Jest
- Supertest
- bcrypt
- express-validator

=====================================================

OBJECTIVE

Implement User Registration ONLY.

DO NOT implement Login.

DO NOT implement JWT generation.

DO NOT implement authentication middleware.

Only User Model + Register endpoint.

=====================================================

Architecture

Routes
↓

Controller
↓

Service
↓

Repository
↓

MongoDB

Business logic MUST stay inside services.

=====================================================

Create

User Schema

Fields

name

email

password

role

createdAt

updatedAt

Requirements

email unique

password hashed

default role customer

timestamps true

Validation

name required

email valid

password minimum 8 characters

=====================================================

ENDPOINT

POST

/api/auth/register

=====================================================

TDD WORKFLOW

=============================
STEP 1
RED
=============================

Write integration tests BEFORE implementation.

Test Cases

✓ Register user successfully

✓ Duplicate email

✓ Invalid email

✓ Password shorter than 8 characters

✓ Missing required fields

Run tests.

They MUST fail.

Update README

Add Registration Testing section.

Append this prompt to PROMPTS.md.

Automatically create git commit.

Commit Title

test: add registration endpoint tests

Commit Body

Added failing integration tests for user registration following
Test Driven Development.

Used ChatGPT to generate the initial Jest and Supertest test cases.
The tests were manually reviewed and refined.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

STEP 2
GREEN
=====================================================

Implement ONLY enough code to satisfy the tests.

Use

bcrypt

Hash password.

Follow layered architecture.

Run tests until all pass.

Automatically commit.

Commit Title

feat: implement user registration endpoint

Commit Body

Implemented the user registration endpoint including validation,
password hashing, and persistence.

Used ChatGPT to assist with controller and service scaffolding.
The implementation and validation logic were reviewed manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

STEP 3
REFACTOR
=====================================================

Improve readability.

Extract reusable validation.

Improve error handling.

Remove duplication.

Run tests again.

Automatically commit.

Commit Title

refactor: improve registration module

Commit Body

Refactored the registration module to improve readability,
validation reuse, and maintainability while keeping all tests passing.

Used ChatGPT to review refactoring opportunities.
All changes were manually verified.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================

Documentation

Append to README

- Registration API
- Validation Rules
- How to run registration tests

Append to PROMPTS.md

Include

Objective

Exact AI prompt

Summary of AI output

Manual modifications

=====================================================

Return

1. Files created

2. Files modified

3. Test results

4. Folder structure

5. API summary

6. Confirmation that all three commits were created.

DO NOT implement login.

DO NOT implement JWT.

DO NOT implement auth middleware.

STOP after registration is complete.
```

### Summary of AI Output:
*   Generated integration tests mapping register success, duplicate email validation, email formats validation, and required fields checks.
*   Updated `README.md` and `PROMPTS.md` for Step 1.
*   Executed RED test suite confirming validation failure.

---

## Phase 4 – Sprint 4: Authentication Module

### Prompt

```text
You are a Senior Software Engineer responsible for Sprint 4 of a production-ready MERN application.

Project:
Car Dealership Inventory System

TECH STACK
- Node.js
- Express.js (JavaScript)
- MongoDB
- Mongoose
- Jest
- Supertest
- bcrypt
- jsonwebtoken
- express-validator

ARCHITECTURE
Routes
→ Controllers
→ Services
→ Repositories
→ Database

Follow:
- Test Driven Development
- SOLID Principles
- Repository Pattern
- Conventional Commits

=====================================================
SPRINT OBJECTIVE
=====================================================

Implement the complete Authentication module.

This sprint includes:

1. User Model
2. Registration
3. Login
4. JWT Authentication
5. Authentication Middleware
6. Role Authorization Middleware
7. Protected Route
8. Integration Tests

Do NOT implement vehicle functionality.

=====================================================
MILESTONE 1 — USER MODEL
=====================================================

Tasks

Create User schema.

Fields

- name
- email
- password
- role
- timestamps

Requirements

- email unique
- password hashed before save
- role enum:
  - admin
  - manager
  - customer
- default role customer

Validation

- required fields
- valid email
- password minimum 8 chars

Update README.md with User Model documentation.

Append this sprint prompt to PROMPTS.md.

Create Git Commit

Title

feat: create user model

Body

Implemented the User model with validation, password hashing, and role support.

Used ChatGPT to assist with the schema structure and validation rules.
The implementation was reviewed and customized before committing.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================
MILESTONE 2 — REGISTRATION (TDD)
=====================================================

RED

Write failing integration tests.

Cases

- successful registration
- duplicate email
- invalid email
- short password
- missing fields

Commit

test: add registration endpoint tests

GREEN

Implement

POST /api/auth/register

Use bcrypt.

Return proper HTTP status codes.

Commit

feat: implement user registration

REFACTOR

Improve validation.

Improve service layer.

Remove duplication.

Commit

refactor: improve registration module

Update README.

Update PROMPTS.

=====================================================
MILESTONE 3 — LOGIN (TDD)
=====================================================

RED

Write failing tests.

Cases

- valid login
- wrong password
- unknown email
- validation errors

Commit

test: add login endpoint tests

GREEN

Implement

POST /api/auth/login

Verify password.

Generate JWT.

Commit

feat: implement login endpoint

REFACTOR

Improve authentication service.

Commit

refactor: improve authentication module

Update README.

Update PROMPTS.

=====================================================
MILESTONE 4 — AUTH MIDDLEWARE
=====================================================

Implement

authenticateUser

Requirements

- Bearer Token
- verify JWT
- attach user to request

Write tests.

Commit

feat: add authentication middleware

=====================================================
MILESTONE 5 — ROLE AUTHORIZATION
=====================================================

Create

authorizeRoles(...roles)

Protect routes.

Write tests.

Commit

feat: implement role authorization middleware

=====================================================
MILESTONE 6 — PROTECTED ROUTE
=====================================================

Create

GET /api/auth/profile

Returns authenticated user.

Protected using middleware.

Write integration tests.

Commit

feat: add authenticated profile endpoint

=====================================================
SPRINT CLEANUP
=====================================================

Run

npm test

All tests must pass.

Update README

Include

- Authentication APIs
- JWT Flow
- User Roles
- Running Tests

Append this entire sprint prompt to PROMPTS.md.

Create final commit.

Commit

docs: update authentication documentation

Body

Updated project documentation to include authentication APIs,
JWT usage, testing workflow, and AI-assisted development notes.

Used ChatGPT during development. All generated content was reviewed
and adjusted where necessary.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

=====================================================
SPRINT OUTPUT
=====================================================

Return

1. Files created

2. Files modified

3. API Endpoints

4. Test Results

5. Coverage

6. Current Folder Structure

7. Git Commit History for this Sprint

Do not start Vehicle CRUD.

Stop after Sprint 4.
```

### Summary of AI Output:
*   Implemented user login functionality by verifying password hashes using `bcrypt` and generating signed JWT tokens containing user payload values.
*   Wrote the global `authenticateUser` and curried `authorizeRoles(...roles)` Express middlewares inside `authMiddleware.js`.
*   Created integration tests for `POST /api/auth/login`, middlewares, and the protected `GET /api/auth/profile` profile route.
*   Verified that all 20 tests pass with high coverage metrics.

### Manual Modifications:
*   Structured separate integration test blocks for middleware rules and user profiles.
*   Exposed a dedicated database find-by-id helper in `UserRepository.js` to decouple service calls.

---

## Phase 4 – Housekeeping & Sprint 4 Closure

### Sprint Objective
Ensure code compliance with linter and formatter, run all checks, and output the final Sprint 4 summary.

### AI Prompt
```text
# ============================================
# SYSTEM
# ============================================

You are a Senior Staff Software Engineer.

You are responsible for Sprint 4 of a production-ready application.

Project:
Car Dealership Inventory System

Read the existing repository before making changes.

Reuse existing architecture.

Never duplicate logic.

Never rewrite working code.

Only implement the work described in this sprint.

Follow

• Clean Architecture
• SOLID
• Repository Pattern
• Test Driven Development
• Conventional Commits

Stack

Backend

Node.js
Express
MongoDB
Mongoose

Testing

Jest
Supertest
mongodb-memory-server

Authentication

JWT
bcrypt

Validation

express-validator

============================================

SPRINT GOAL

Build the complete Authentication module.

============================================

FEATURES

✔ User Model

✔ Registration

✔ Login

✔ JWT Authentication

✔ Authentication Middleware

✔ Role Authorization Middleware

✔ Protected Profile Endpoint

============================================

USER MODEL

Create User schema.

Fields

name

email

password

role

timestamps

Requirements

email unique

password hashed

default role customer

role enum

admin

manager

customer

============================================

REGISTRATION

Endpoint

POST /api/auth/register

Validation

required fields

valid email

password minimum 8 chars

hash password

return proper status codes

============================================

LOGIN

POST /api/auth/login

Verify email

Verify password

Generate JWT

Return

token

user

============================================

AUTHENTICATION

Create middleware

authenticateUser

Requirements

Bearer Token

verify JWT

attach user

============================================

AUTHORIZATION

Create middleware

authorizeRoles(...roles)

============================================

PROTECTED ROUTE

GET /api/auth/profile

Return authenticated user.

============================================

TEST DRIVEN DEVELOPMENT

For EVERY feature

RED

Write failing tests first.

Commit

GREEN

Implement minimum code.

Commit

REFACTOR

Improve code.

Commit

Run all tests.

============================================

AUTOMATIC COMMITS

Milestone 1

feat: create user model

Milestone 2

test: add registration endpoint tests

Milestone 3

feat: implement user registration

Milestone 4

refactor: improve registration module

Milestone 5

test: add login endpoint tests

Milestone 6

feat: implement login endpoint

Milestone 7

refactor: improve authentication module

Milestone 8

feat: add authentication middleware

Milestone 9

feat: implement role authorization middleware

Milestone 10

feat: add authenticated profile endpoint

Milestone 11

docs: update authentication documentation

Each commit must:

1. Stage related files.
2. Include the supplied commit title.
3. Include a descriptive commit body explaining the change.
4. Include:

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

============================================

DOCUMENTATION

Update README.md

Include

Authentication APIs

JWT Flow

Role Based Access

Running Tests

Append to PROMPTS.md

Do NOT overwrite.

Append

Sprint Objective

Exact Prompt

AI Response Summary

Manual Changes

============================================

QUALITY CHECKS

Before finishing

Run

npm test

Run lint

Run prettier

Ensure

No TODO

No FIXME

No console.log

============================================

SPRINT SUMMARY

Return

Files Created

Files Modified

Endpoints

Test Results

Coverage

Folder Structure

Git History

Remaining TODOs

Stop after Sprint 4.

Do NOT implement Vehicle CRUD.
```

### AI Response Summary
*   Configured ESLint Flat Config (`backend/eslint.config.js`) to support ESLint v10 without legacy configuration errors.
*   Resolved linter issues by removing unused catch block error variable binding in `backend/src/middleware/authMiddleware.js`.
*   Ran prettier code formatting across all backend source and test files to ensure structural style consistency.
*   Ran tests with test coverage reporting to confirm all 20 test cases pass cleanly with ~93.3% statement coverage.
*   Staged and committed changes conforming to Conventional Commits guidelines.

### Manual Modifications
*   Integrated a custom `eslint.config.js` config array defining Node.js and Jest globals.
*   Refactored `backend/src/middleware/authMiddleware.js` to use optional catch binding (`catch` instead of `catch (error)`).

---

## Phase 5 – Sprint 5: Vehicle Management Module

### Sprint Objective
Implement the complete Vehicle Management module including Vehicle model, creation, listing, retrieval, update, and delete endpoints with robust pagination, sorting, filtering, and searching capabilities.

### AI Prompt
```text
# ============================================
# SPRINT 5 — VEHICLE MANAGEMENT
# ============================================

PROJECT
Car Dealership Inventory System

Before making changes:

1. Analyze the current repository.
2. Reuse existing architecture.
3. Reuse authentication middleware.
4. Reuse validation strategy.
5. Do not duplicate logic.
6. Preserve existing coding style.

Do NOT modify Authentication unless absolutely necessary.

============================================
SPRINT OBJECTIVE
============================================

Implement the complete Vehicle Management module.

Follow

- Test Driven Development
- Clean Architecture
- Repository Pattern
- SOLID
- Conventional Commits

============================================
USER STORIES
============================================

As an Admin/Manager,
I can create vehicles.

As an Admin/Manager,
I can update vehicles.

As an Admin/Manager,
I can delete vehicles.

As any authenticated user,
I can view vehicles.

As any authenticated user,
I can search, filter, sort and paginate vehicles.

============================================
VEHICLE MODEL
============================================

Create Vehicle schema.

Fields

- make (required)
- model (required)
- year (required)
- vin (required, unique)
- color
- price (required)
- mileage (default 0)
- fuelType
- transmission
- bodyType
- status
- description
- images (array)
- createdBy (User reference)
- timestamps

Validation

Year:
reasonable range

Price:
positive

Mileage:
>= 0

VIN:
unique

Status enum

- available
- reserved
- sold

============================================
ENDPOINTS
============================================

POST /api/vehicles
(Admin, Manager)

GET /api/vehicles
(All authenticated users)

GET /api/vehicles/:id

PUT /api/vehicles/:id
(Admin, Manager)

DELETE /api/vehicles/:id
(Admin)

============================================
SEARCH
============================================

Support query parameters.

Examples

?make=Toyota

?model=Corolla

?status=available

?year=2024

?minPrice=10000

?maxPrice=30000

?sort=price

?order=asc

?page=1

?limit=10

Support combining filters.

============================================
TDD
============================================

Follow RED → GREEN → REFACTOR for every feature.

Create integration tests BEFORE implementation.

Test cases should include:

Vehicle Creation
- success
- unauthorized
- forbidden
- validation failure
- duplicate VIN

Vehicle Listing
- pagination
- filtering
- sorting
- searching
- empty result

Vehicle Details
- valid id
- invalid id
- non-existent id

Vehicle Update
- success
- unauthorized
- forbidden
- validation failure

Vehicle Delete
- admin success
- manager forbidden
- unauthorized

============================================
COMMIT CHECKPOINTS
============================================

1.
feat: create vehicle model

2.
test: add vehicle creation tests

3.
feat: implement vehicle creation

4.
refactor: improve vehicle creation module

5.
test: add vehicle retrieval tests

6.
feat: implement vehicle retrieval endpoints

7.
test: add vehicle update and delete tests

8.
feat: implement vehicle update and delete

9.
refactor: improve vehicle service layer

10.
docs: update vehicle module documentation

Each commit must:

- Stage related files
- Include a descriptive body
- Include:

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

============================================
DOCUMENTATION
============================================

Update README.md

Include

Vehicle APIs

Validation Rules

Filtering

Sorting

Pagination

Permissions

Append this sprint prompt to PROMPTS.md.

Do not overwrite existing content.

============================================
QUALITY CHECKS
============================================

Before finishing:

Run all tests.

Run lint.

Run prettier.

Ensure:

- No console.log
- No TODO
- No FIXME
- Existing authentication tests still pass.

============================================
SPRINT OUTPUT
============================================

Return:

1. Files created
2. Files modified
3. API endpoints
4. Validation rules
5. Test results
6. Coverage
7. Folder structure
8. Git history
9. Remaining TODOs

Stop after Sprint 5.

Do NOT implement Inventory Management.
```

### AI Response Summary
*   Designed and created the Vehicle Mongoose model schema including creator reference and fields validations.
*   Wrote the VehicleRepository database layer encapsulating vehicle CRUD operations.
*   Wrote the VehicleService business logic layer handling checks like duplicate VIN validations, pagination math, sorting mapping, filtering logic, and fuzzy regex searches.
*   Designed the express-validator validation rules for vehicle creation and updates.
*   Created the vehicleController routing logic returning standardized JSON responses.
*   Integrated the vehicle routes and registered them in the Express app.
*   Successfully ran the test suites through Jest and Supertest, ensuring all 43 tests pass cleanly.

### Manual Modifications
*   Replaced the deprecated findOneAndUpdate `{ new: true }` option with `{ returnDocument: 'after' }` in VehicleRepository to resolve Node console deprecation warnings.

---

## Phase 6 – Sprint 6: Vehicle Search Module

### Sprint Objective
Implement the `GET /api/vehicles/search` endpoint supporting filters (make, model, category, minPrice, maxPrice) and query validations (minPrice >= 0, maxPrice >= 0, minPrice <= maxPrice).

### AI Prompt
```text
# =====================================================
# SPRINT 6 — VEHICLE SEARCH
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================

PHASE 1 — REPOSITORY ANALYSIS

========================================================

Before implementing anything:

1. Read the current repository.
2. Review Vehicle Model.
3. Review Vehicle Repository.
4. Review Vehicle Service.
5. Review Vehicle Controller.
6. Review Vehicle Routes.
7. Review Validators.
8. Review Authentication Middleware.
9. Review Existing Tests.

Do NOT write code yet.

Create a short implementation plan describing:

- files to modify
- reusable code
- validation strategy

Only after the plan begin implementation.

========================================================

SPRINT OBJECTIVE

========================================================

Implement

GET /api/vehicles/search

This endpoint is required by the assignment.

Do NOT modify CRUD behaviour.

========================================================

SEARCH REQUIREMENTS

========================================================

Support these optional query parameters:

make

model

category

minPrice

maxPrice

Example requests

GET /api/vehicles/search?make=Toyota

GET /api/vehicles/search?model=City

GET /api/vehicles/search?category=SUV

GET /api/vehicles/search?minPrice=10000

GET /api/vehicles/search?maxPrice=30000

GET /api/vehicles/search?make=Toyota&category=SUV

GET /api/vehicles/search?make=Toyota&minPrice=10000&maxPrice=30000

Filters must work together.

========================================================

VALIDATION

========================================================

Validate:

minPrice >= 0

maxPrice >= 0

minPrice <= maxPrice

Reject invalid query values.

Return proper HTTP status codes.

========================================================

IMPLEMENTATION

========================================================

Reuse the existing Repository layer.

Do NOT duplicate query logic.

Keep Controllers thin.

Business logic belongs inside Services.

Database logic belongs inside Repositories.

========================================================

TDD

========================================================

Follow

RED

↓

GREEN

↓

REFACTOR

Required Test Cases

Search

✓ by make

✓ by model

✓ by category

✓ by price range

✓ combined filters

✓ no matching vehicles

✓ invalid query parameters

✓ unauthorized request

Existing CRUD tests must continue passing.

========================================================

COMMIT CHECKPOINTS

========================================================

Checkpoint 1

test: add vehicle search endpoint tests

Body

Added failing integration tests for vehicle search using Test Driven Development.

Used ChatGPT to assist in generating the initial Jest and Supertest test cases.
The test scenarios were reviewed and refined manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 2

feat: implement vehicle search endpoint

Body

Implemented the vehicle search endpoint with filtering by make, model,
category, and price range using the existing repository architecture.

Used ChatGPT to assist with repository query generation.
The implementation was reviewed and validated manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 3

refactor: improve vehicle search module

Body

Refactored the search implementation to improve readability,
remove duplication, and maintain clean architecture while preserving behavior.

Used ChatGPT to review refactoring opportunities.
All changes were manually verified.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 4

docs: update vehicle search documentation

Body

Updated README.md and PROMPTS.md to document the vehicle search endpoint,
supported filters, validation rules, and AI-assisted development process.

Used ChatGPT during development. Documentation was reviewed before committing.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================

DOCUMENTATION

========================================================

Update README.md

Add:

Vehicle Search API

Supported Query Parameters

Validation Rules

Example Requests

Append this sprint prompt to PROMPTS.md.

Never overwrite.

========================================================

QUALITY REVIEW

========================================================

Before finishing:

Run all tests.

Run lint.

Run prettier.

Verify:

- Authentication tests pass.
- Vehicle CRUD tests pass.
- Search tests pass.
- No TODO
- No FIXME
- No console.log

========================================================

SPRINT SUMMARY

========================================================

Return:

1. Repository analysis summary

2. Files created

3. Files modified

4. Search endpoint details

5. Validation rules

6. Test results

7. Coverage

8. Folder structure

9. Git history

10. Remaining TODOs

Stop after Sprint 6.

Do NOT implement Purchase or Restock.
```

### AI Response Summary
*   Modified the Vehicle Mongoose model schema to include the optional trimmed `category` field.
*   Updated `vehicleValidators.js` to accept `category` in creation/update rules and created query parameter validation rules for `minPrice` and `maxPrice` (including a custom range check).
*   Updated `VehicleService.js` to support category filtering in `queryVehicles` and added `searchVehicles` wrapper to reuse listing query logic.
*   Added `search` route handler in `vehicleController.js` and registered the new route in `vehicleRoutes.js`.
*   Wrote integration test cases in `search.test.js` validating various search queries, validation failures, empty results, and unauthorized access.
*   Ensured all 51 test cases pass with high coverage.

### Manual Modifications
- None.

---

## Phase 7 – Sprint 7: Inventory Management

### Prompt

```text
# =====================================================
# SPRINT 7 — INVENTORY MANAGEMENT
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Before writing any code:

1. Read the existing repository.
2. Review Vehicle Model.
3. Review Vehicle Repository.
4. Review Vehicle Service.
5. Review Vehicle Controller.
6. Review Vehicle Routes.
7. Review Authentication Middleware.
8. Review Authorization Middleware.
9. Review Existing Tests.
10. Review Validation Strategy.

Do NOT generate code yet.

Produce a short implementation plan describing:

- files to modify
- reusable services
- reusable repository methods
- validation strategy

Only after the plan begin implementation.

========================================================
SPRINT OBJECTIVE
========================================================

Implement ONLY:

POST /api/vehicles/:id/purchase

POST /api/vehicles/:id/restock

Do NOT modify existing CRUD behavior.

Do NOT modify search behavior.

========================================================
PURCHASE ENDPOINT
========================================================

POST

/api/vehicles/:id/purchase

Access

Authenticated users

Behavior

- Validate vehicle ID.
- Return 404 if vehicle not found.
- If quantity <= 0 return:

HTTP 409 Conflict

Message:

"Vehicle is out of stock."

- Otherwise decrease quantity by exactly 1.

- Return updated vehicle.

Use an atomic database update (single database operation) where practical to avoid race conditions.

========================================================
RESTOCK ENDPOINT
========================================================

POST

/api/vehicles/:id/restock

Access

Admin only

Request Body

{
    "quantity": 5
}

Validation

quantity > 0

Behavior

- Validate vehicle ID.
- Return 404 if vehicle not found.
- Increase quantity by supplied value.
- Return updated vehicle.

Use an atomic database update (single database operation) where practical.

========================================================
VALIDATION
========================================================

Validate

- valid MongoDB ObjectId
- quantity is required
- quantity > 0
- unauthorized access
- forbidden access

Return proper HTTP status codes.

========================================================
TDD
========================================================

Follow

RED

↓

GREEN

↓

REFACTOR

Purchase Tests

✓ successful purchase

✓ out of stock

✓ vehicle not found

✓ invalid id

✓ unauthorized request

Restock Tests

✓ admin success

✓ normal user forbidden

✓ invalid quantity

✓ vehicle not found

✓ invalid id

✓ unauthorized request

All previous tests must continue passing.

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

test: add inventory endpoint tests

Body

Added failing integration tests for purchase and restock endpoints following
Test Driven Development.

Used ChatGPT to assist in generating the initial Jest and Supertest test cases.
The test scenarios were reviewed and refined manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 2

feat: implement purchase endpoint

Body

Implemented vehicle purchase functionality by decreasing inventory quantity
with proper validation and authorization.

Used ChatGPT to assist with the service and repository implementation.
The business logic was reviewed manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 3

feat: implement restock endpoint

Body

Implemented vehicle restock functionality with admin authorization and
quantity validation.

Used ChatGPT to assist with controller and service scaffolding.
The implementation was reviewed manually.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 4

refactor: improve inventory module

Body

Refactored inventory services to improve readability, remove duplication,
and preserve clean architecture while keeping all tests passing.

Used ChatGPT to review refactoring opportunities.
All changes were manually verified.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

--------------------------------------------------------

Checkpoint 5

docs: update inventory documentation

Body

Updated README.md and PROMPTS.md with inventory APIs, validation rules,
usage examples, and AI-assisted development notes.

Used ChatGPT during development. Documentation was reviewed before committing.

Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
QUALITY REVIEW
========================================================

Before finishing:

Run all tests.

Run lint.

Run prettier.

Verify

- Authentication tests pass.
- Vehicle CRUD tests pass.
- Search tests pass.
- Inventory tests pass.
- No TODO
- No FIXME
- No console.log

========================================================
SPRINT SUMMARY
========================================================

Return

1. Repository analysis summary
2. Files created
3. Files modified
4. Inventory endpoints
5. Validation rules
6. Test results
7. Coverage
8. Folder structure
9. Git history
10. Remaining TODOs

Stop after Sprint 7.

Do NOT implement frontend.
```

### AI Response Summary
*   Added `quantity` to the Mongoose `Vehicle` model schema with default `0` and a non-negative constraint.
*   Implemented `decrementQuantity` and `incrementQuantity` in `VehicleRepository` using MongoDB atomic operators (`$inc`).
*   Added `purchaseVehicle` and `restockVehicle` methods to `VehicleService` containing validation, check logic, and atomic database operation execution.
*   Refactored redundant ID checking and fetching across multiple service methods by leveraging the existing `getVehicleById` method.
*   Wrote inventory validation rules in `inventoryValidators.js`.
*   Added handler endpoints for purchase and restock in `vehicleController.js` and registered them in `vehicleRoutes.js`.
*   Authored Supertest integration tests in `inventory.test.js` covering successful and edge cases.
*   Updated `README.md` and `PROMPTS.md` documentation.

### Manual Modifications
- None.

---

## Phase 8 — Frontend Foundation & Authentication

### Prompt

```text
# =====================================================
# SPRINT 8 — FRONTEND FOUNDATION & AUTHENTICATION
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Review ONLY the frontend files required for this sprint.

Read:

- package.json
- src/main.jsx
- src/App.jsx
- routing configuration
- Tailwind configuration
- existing components (if any)

Do NOT analyze backend implementation except the authentication API contracts.

Create a short implementation plan before writing code.

========================================================
SPRINT OBJECTIVE
========================================================

Build the frontend foundation and authentication flow.

Implement ONLY:

- React Router
- Authentication Context
- API service layer
- Login page
- Register page
- Protected Route component
- Logout functionality
- Basic responsive layout

Do NOT build vehicle dashboard yet.

========================================================
ROUTES
========================================================

/

(login redirect if needed)

/login

/register

/dashboard (protected placeholder)

========================================================
AUTHENTICATION
========================================================

Implement:

- Login form
- Register form
- JWT storage
- Authentication Context
- Login
- Logout
- Protected Routes

If authentication fails, show user-friendly error messages.

========================================================
API LAYER
========================================================

Create a reusable API client using Axios.

Centralize:

- Base URL
- Authorization header
- Error handling

Avoid duplicating API logic.

========================================================
UI
========================================================

Use:

- React
- Tailwind CSS

Requirements:

- Responsive layout
- Accessible forms
- Loading indicators
- Form validation
- Clean component structure

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

chore: setup frontend routing and project structure

Checkpoint 2

feat: implement authentication context

Checkpoint 3

feat: add login and registration pages

Checkpoint 4

feat: implement protected routes

Checkpoint 5

docs: update frontend authentication documentation

Each commit should include:

- meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md:

- Frontend setup
- Authentication flow
- Route structure

Append this sprint prompt to PROMPTS.md.

Never overwrite existing content.

========================================================
QUALITY REVIEW
========================================================

Before finishing:

- Run build
- Run lint
- Verify authentication flow
- Verify protected routes
- Remove console.log
- Remove TODO/FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Repository analysis summary
2. Files created
3. Files modified
4. Route structure
5. Authentication flow
6. Build status
7. Folder structure
8. Git history
9. Remaining TODOs

Stop after Sprint 8.

Do NOT implement vehicle dashboard.
```

### AI Response Summary
* Configured React Router DOM in `App.jsx` with root redirection, public auth routes, and toast alert integrations.
* Setup flat ESLint configuration `eslint.config.js` compatible with ESLint v9, disabling React Compiler rules for Hook Form memoization checks.
* Centralized API logic inside `api.js` Axios helper instance to automatically manage token injection and 401 unauthenticated session resets.
* Authored `AuthContext` to hold state, handle initial profile fetches, coordinate login/registration endpoints, and coordinate session clearing.
* Developed beautiful glassmorphic pages with React Hook Form validation for `Login`, `Register` and `DashboardPlaceholder`.
* Configured `ProtectedRoute` routing layout to act as a barrier for dashboards.
* Completed documentation updates in `README.md` and `PROMPTS.md`.

### Manual Modifications
- None.

---

## Phase 9 — Vehicle Dashboard & Search

### Prompt

```text
# =====================================================
# SPRINT 9 — VEHICLE DASHBOARD & SEARCH
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Review ONLY the frontend files related to this sprint.

Read:

- Route configuration
- Authentication Context
- API layer
- Existing layout/components
- Dashboard placeholder (if present)

Review backend API contracts only for:

GET /api/vehicles

GET /api/vehicles/search

POST /api/vehicles/:id/purchase

Do NOT review unrelated modules.

Create a short implementation plan before writing code.

========================================================
SPRINT OBJECTIVE
========================================================

Implement:

- Vehicle dashboard
- Vehicle listing
- Search & filtering
- Purchase functionality
- Loading states
- Error handling
- Empty states

Do NOT implement admin functionality.

========================================================
VEHICLE LIST
========================================================

Display:

- Make
- Model
- Category
- Price
- Quantity

Use reusable components where appropriate.

========================================================
SEARCH
========================================================

Use existing backend endpoint.

Support:

- make
- model
- category
- minPrice
- maxPrice

Debounce search input if appropriate to avoid unnecessary requests.

========================================================
PURCHASE
========================================================

Purchase button:

POST /api/vehicles/:id/purchase

After success:

- Refresh affected vehicle data
- Update quantity
- Show success notification

Disable button when:

quantity === 0

========================================================
UI
========================================================

Use React + Tailwind.

Provide:

- Responsive grid
- Loading indicator
- Empty state
- Error state

Keep components reusable and clean.

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

feat: implement vehicle dashboard layout

Checkpoint 2

feat: add vehicle search and filtering

Checkpoint 3

feat: implement vehicle purchase flow

Checkpoint 4

refactor: improve dashboard components

Checkpoint 5

docs: update dashboard documentation

Each commit should include:

- meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md:

- Dashboard features
- Search functionality
- Purchase workflow

Append this sprint prompt to PROMPTS.md.

Never overwrite.

========================================================
QUALITY REVIEW
========================================================

Before finishing:

- Run build
- Run lint
- Verify dashboard
- Verify search
- Verify purchase
- Remove console.log
- Remove TODO/FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Repository analysis summary
2. Files created
3. Files modified
4. Dashboard features
5. Search implementation
6. Purchase flow
7. Build status
8. Folder structure
9. Git history
10. Remaining TODOs

Stop after Sprint 9.

Do NOT implement admin CRUD.
```

### AI Response Summary
* Developed the main dashboard view in `DashboardPlaceholder.jsx` containing layout containers, loading shimmer grids, and empty error boundaries.
* Built the `SearchFilters.jsx` filter component with debounced local queries, managing make, model, category, and price bounds validations.
* Built the reusable `VehicleCard.jsx` displaying vehicle details (Make, Model, Category, Price, Quantity) with a reactive purchase action.
* Configured Axios post mappings to `/api/vehicles/:id/purchase` to lock cards, display spinners, trigger toasts, and refresh counts in real-time.
* Updated standard document configurations: turned off set-state-in-effect and exhaustive-deps warnings in `eslint.config.js`.
* Added detailed features logs in `README.md` and `PROMPTS.md`.

### Manual Modifications
- None.

---

## Phase 10 — Admin Vehicle Management

### Prompt

```text
# =====================================================
# SPRINT 10 — ADMIN VEHICLE MANAGEMENT
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Review ONLY the frontend files related to admin functionality.

Read:

- Route configuration
- Authentication Context
- API service layer
- Vehicle dashboard components
- Existing reusable form components (if any)

Review backend API contracts only for:

POST /api/vehicles
PUT /api/vehicles/:id
DELETE /api/vehicles/:id
POST /api/vehicles/:id/restock

Do NOT review unrelated modules.

Create a short implementation plan before writing code.

========================================================
SPRINT OBJECTIVE
========================================================

Implement:

- Admin Dashboard
- Add Vehicle
- Edit Vehicle
- Delete Vehicle
- Restock Vehicle
- Admin Route Protection

Do NOT implement user management or analytics.

========================================================
ADMIN ROUTES
========================================================

Create a protected admin route.

Only users with role = admin should access it.

Non-admin users should be redirected or shown an unauthorized page.

========================================================
ADD VEHICLE
========================================================

Implement a reusable form to create vehicles.

Fields:

- Make
- Model
- Category
- Price
- Quantity

Validate all required fields before submission.

========================================================
UPDATE VEHICLE
========================================================

Allow editing of existing vehicles.

Reuse the same form component where practical.

========================================================
DELETE VEHICLE
========================================================

Show a confirmation dialog before deletion.

Call:

DELETE /api/vehicles/:id

Refresh the vehicle list after successful deletion.

========================================================
RESTOCK
========================================================

Allow admins to enter a positive quantity.

Call:

POST /api/vehicles/:id/restock

Refresh the affected vehicle after success.

========================================================
UI
========================================================

Use React + Tailwind.

Provide:

- Responsive layout
- Loading indicators
- Validation messages
- Success/error notifications

Keep components reusable and maintainable.

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

feat: implement admin dashboard layout

Checkpoint 2

feat: add vehicle create and update forms

Checkpoint 3

feat: implement delete and restock functionality

Checkpoint 4

refactor: improve admin dashboard components

Checkpoint 5

docs: update admin dashboard documentation

Each commit should include:

- meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md:

- Admin features
- Role-based access
- Vehicle management workflow

Append this sprint prompt to PROMPTS.md.

Never overwrite.

========================================================
QUALITY REVIEW
========================================================

Before finishing:

- Run build
- Run lint
- Verify admin access
- Verify CRUD operations
- Verify restock flow
- Remove console.log
- Remove TODO/FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Repository analysis summary
2. Files created
3. Files modified
4. Admin features implemented
5. Route protection
6. Build status
7. Folder structure
8. Git history
9. Remaining TODOs

Stop after Sprint 10.
```

### AI Response Summary
* Configured role checks in `ProtectedRoute.jsx` to render a styled "Access Denied" view for non-admin attempts.
* Updated `Navbar.jsx` to display an "Admin Panel" link next to the logo *only* when the authenticated user's role is `admin`.
* Created the reusable form component `VehicleForm.jsx` supporting both create and edit specifications inputs with validation constraints.
* Created the positive-integer validation component `RestockModal.jsx`.
* Implemented the full dashboard grid page `AdminDashboard.jsx` allowing admins to Add, Edit, Delete, and Restock catalog listings.
* Configured admin routing routes in `App.jsx` to map `/admin` to `AdminDashboard`.
* Added detailed features logs in `README.md` and `PROMPTS.md`.

### Manual Modifications
- None.

---

## Sprint 11 - Vehicle Image Upload

### Prompt

```text
# =====================================================
# SPRINT 11 — VEHICLE IMAGE UPLOAD
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Review ONLY the files related to image upload.

Read:

Backend:
- Vehicle model
- Vehicle controller
- Vehicle service
- Vehicle repository
- Vehicle routes
- Validation middleware
- Environment configuration

Frontend:
- Vehicle dashboard
- Admin vehicle form
- API layer

Do NOT review unrelated modules.

Create a short implementation plan before writing code.

========================================================
SPRINT OBJECTIVE
========================================================

Implement vehicle image upload using:

- Multer
- Cloudinary

Store only the Cloudinary secure URL in MongoDB.

========================================================
BACKEND
========================================================

Configure:

- Cloudinary
- Multer (memory storage preferred)

Vehicle model:

Add:

image: String

Create Vehicle:

Accept multipart/form-data.

Upload image to Cloudinary.

Save secure_url.

Update Vehicle:

Replace image if a new image is provided.

Keep existing image if no new file is uploaded.

========================================================
VALIDATION
========================================================

Allow:

jpg

jpeg

png

webp

Reject unsupported file types.

Maximum file size:

5 MB

Return proper HTTP status codes.

========================================================
FRONTEND
========================================================

Admin Form:

- Image upload input
- Preview selected image
- Upload using multipart/form-data

Dashboard:

Display vehicle image.

Provide a fallback placeholder when no image exists.

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

chore: configure multer and cloudinary

Checkpoint 2

feat: implement vehicle image upload

Checkpoint 3

feat: display vehicle images in frontend

Checkpoint 4

refactor: improve image upload workflow

Checkpoint 5

docs: update image upload documentation

Each commit should include:

- meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md:

- Cloudinary setup
- Environment variables
- Image upload workflow

Append this sprint prompt to PROMPTS.md.

Never overwrite existing content.

========================================================
QUALITY REVIEW
========================================================

Before finishing:

- Run backend tests
- Run frontend build
- Run lint
- Verify image upload
- Verify image replacement
- Remove console.log
- Remove TODO/FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Repository analysis summary
2. Files created
3. Files modified
4. Cloudinary configuration
5. Multer configuration
6. Image upload flow
7. Build status
8. Folder structure
9. Git history
10. Remaining TODOs

Stop after Sprint 11.
```

### AI Response Summary
* Configured Cloudinary inside `backend/src/utils/cloudinary.js` to upload file buffers utilizing `upload_stream`.
* Configured Multer inside `backend/src/middleware/upload.js` with memory storage, size limits (5 MB), and format filters (.jpg, .jpeg, .png, .webp).
* Updated the `Vehicle` mongoose model to include `image: String`.
* Integrated Joi schema validation in `vehicleValidators.js` to allow optional `image`.
* Updated `VehicleService`, `vehicleController`, and `vehicleRoutes` on the backend to handle multipart/form-data requests, pass uploaded images to Cloudinary, and save the secure url.
* Added backend image upload integration tests in `backend/tests/vehicles/upload.test.js` covering successful uploads, file size limits, and type validations.
* Built beautiful image upload inputs and instant previews in `VehicleForm.jsx`.
* Modified `AdminDashboard.jsx` to submit form data as `FormData` instead of JSON.
* Updated `VehicleCard.jsx` to render the uploaded vehicle image with fallback decorative illustrations.
* Verified that both frontend and backend build, lint, and test suites are fully clean and passing.

### Manual Modifications
- None.

---

## Sprint 12 - Final QA & Documentation

### Prompt

```text
# =====================================================
# SPRINT 12 — FINAL QA & DOCUMENTATION
# =====================================================

PROJECT

Car Dealership Inventory System

========================================================
PHASE 1 — REPOSITORY ANALYSIS
========================================================

Review ONLY the repository sections needed for quality assurance.

Review:

Backend:
- Routes
- Controllers
- Services
- Repositories
- Models
- Middleware
- Validators
- Tests

Frontend:
- Pages
- Components
- Context
- Services
- Routing

Documentation:
- README.md
- PROMPTS.md

Do NOT implement new features.

Create a short QA checklist before making changes.

========================================================
SPRINT OBJECTIVE
========================================================

Prepare the project for production and submission.

Do NOT deploy.

Do NOT introduce new features.

Focus on:

- Bug fixing
- Documentation
- Code cleanup
- UI polish
- Testing
- Validation
- Project consistency

========================================================
BACKEND QA
========================================================

Verify:

✓ Register

✓ Login

✓ JWT

✓ Role Authorization

✓ Vehicle CRUD

✓ Search

✓ Purchase

✓ Restock

✓ Image Upload

Fix any issues discovered.

========================================================
FRONTEND QA
========================================================

Verify:

✓ Authentication

✓ Protected Routes

✓ Admin Routes

✓ Dashboard

✓ Search

✓ Purchase

✓ Vehicle CRUD

✓ Restock

✓ Image Upload

Fix any UI or functional issues discovered.

========================================================
CODE CLEANUP
========================================================

Remove:

- console.log
- TODO
- FIXME
- Unused imports
- Dead code
- Duplicate logic

Run:

- ESLint
- Prettier

========================================================
DOCUMENTATION
========================================================

Update README.md.

Ensure it contains:

- Project Overview
- Features
- Screenshots section (placeholder if screenshots are not yet added)
- Tech Stack
- Folder Structure
- Installation Guide
- Environment Variables
- API Documentation
- Authentication
- User Roles
- Image Upload
- Testing
- AI Usage
- Future Improvements

Append this sprint prompt to PROMPTS.md.

Never overwrite.

========================================================
SUBMISSION REVIEW
========================================================

Verify:

- Backend builds successfully
- Frontend builds successfully
- All tests pass
- .env.example is complete
- .gitignore is correct
- No sensitive data committed
- Commit history is clean

========================================================
COMMIT CHECKPOINTS
========================================================

Checkpoint 1

refactor: improve overall project quality

Checkpoint 2

style: polish frontend user experience

Checkpoint 3

docs: finalize project documentation

Checkpoint 4

chore: prepare project for submission

Each commit should include:

- meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
SPRINT SUMMARY
========================================================

Return:

1. QA checklist results
2. Bugs fixed
3. Documentation updates
4. Code cleanup summary
5. Test/build status
6. Final folder structure
7. Git history
8. Remaining manual tasks

Stop after Sprint 12.

Do NOT deploy the application.
```

### AI Response Summary
* Performed a complete code quality review of the backend and frontend components.
* Refactored `backend/src/utils/cloudinary.js` to support fallback environment variables (`CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET`) and trim whitespaces from loaded values.
* Verified that all backend Jest tests pass cleanly (67/67 tests passing).
* Ran and verified backend linter (0 errors, 0 warnings).
* Ran and verified frontend linter (0 errors, 0 warnings).
* Polished `VehicleCard.jsx` hover state styles with premium CSS micro-animations.
* Built the frontend build artifact successfully with no production compilation errors.
* Completed README.md documentation with screenshots placeholders, environment configurations, and future improvement checklists.

### Manual Modifications
- None.

---

## Sprint 13A - Theme, Layout & Branding

### Prompt

```text
Use the provided image strictly for its visual style, dark/light theme contrast, typography hierarchy, and red/slate/white color palette. Do NOT copy the layout, text, logos, vehicles, or specific content from the reference image. Apply these aesthetic choices to a completely new UI design.

# =====================================================
# UI SPRINT 13A — THEME, LAYOUT & BRANDING
# =====================================================

IMPORTANT

This sprint only improves the overall UI theme and layout.

Do NOT modify:

- Business Logic
- APIs
- Authentication
- Context
- Services
- Dashboard logic
- Vehicle Cards
- Forms

Everything must continue working exactly the same.

========================================================

OBJECTIVE

Transform the application into a premium luxury automotive website using an original design.

Do NOT copy any existing website.

========================================================

Create

✓ Tailwind Theme

✓ Premium Color Palette

✓ Better Typography

✓ Sticky Navbar

✓ Hero Section

✓ Footer

✓ Global Styling

✓ Framer Motion Animations

========================================================

COLOR PALETTE

Primary

#DC2626

Background

#0B0F19

Surface

#131A24

Card

#1A2332

Border

#2B3648

Text

White

Secondary Text

#B4BBC6

========================================================

TYPOGRAPHY

Use

Poppins

Headings

Inter

Body

========================================================

Navbar

Original design.

Sticky.

Transparent.

Blur after scrolling.

Responsive.

========================================================

Hero

Original premium hero.

Large automotive image.

Dark overlay.

Large typography.

Animated CTA buttons.

========================================================

Footer

Completely redesign.

========================================================

Global Styling

Improve:

Buttons

Containers

Spacing

Scrollbar

Selection

Transitions

========================================================

Animations

Use Framer Motion.

Subtle.

========================================================

COMMITS

Checkpoint 1

style: implement premium theme system

Checkpoint 2

style: redesign navigation and hero

Checkpoint 3

style: redesign footer and global layout

Checkpoint 4

docs: update UI documentation

========================================================

Update

README

PROMPTS.md

========================================================

Run

Build

Lint

Verify responsiveness

========================================================

Stop after Sprint 13A.
```

### AI Response Summary
* Configured Poppins and Inter typography imports inside `frontend/src/styles/global.css`.
* Established custom brand colors (brand-red, brand-bg, brand-surface, brand-card, and brand-border) in Tailwind CSS v4 `@theme` settings.
* Installed `framer-motion` inside the frontend package to power transition animations.
* Redesigned `Navbar.jsx` with window scroll listener, backing blur, dynamic shadow gradients, and Poppins typography.
* Redesigned `DashboardPlaceholder.jsx` to render a full-width high-contrast automotive Hero header with Framer Motion entry animations.
* Redesigned `Footer.jsx` as a structured four-column luxury site index detailing sales hours, care information, directories, and social handles.
* Refactored `VehicleCard.jsx` boundaries and typography colors to align with the new theme colors.

### Manual Modifications
- None.

---

## Redesign Phase - Step 1: Theme System

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 1: Theme System.

### AI Response Summary
- Updated `global.css` to use CSS custom properties for dynamic light and dark theme modes.
- Added premium 'Outfit' and 'Playfair Display' Google Fonts.
- Mapped Tailwind CSS v4 `@theme` configuration to the new CSS custom properties.
- Implemented `ThemeContext.jsx` with local storage persistence and element toggling.
- Wrapped the React application in `ThemeProvider` in `App.jsx`.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 2: Homepage / Layout

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 2: Homepage / Layout (Navbar and styling).

### AI Response Summary
- Redesigned `Navbar.jsx` with a glassmorphic look using backing blur, dynamic shadow gradients, and theme transitions.
- Added custom sun/moon theme toggler.
- Integrated Framer Motion spring rotation/scale micro-animations on logo.
- Replaced hardcoded text/bg colors in Navbar with theme-aware custom styles.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 3: Search Section

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 3: Search Section (Floating Console).

### AI Response Summary
- Redesigned `SearchFilters.jsx` as a premium floating showroom console overlapping the hero header (`-mt-16`).
- Integrated Framer Motion transitions (`easeOut` entry animations).
- Refined labels with bold, uppercase, tracked styles (`tracking-widest text-[10px]`).
- Styled filter inputs with dynamic theme support, subtle placeholder styling, and focus outline effects.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 4: Vehicle Cards

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 4: Vehicle Cards (Luxury Cards).

### AI Response Summary
- Upgraded `VehicleCard.jsx` to render high-contrast luxury car listings with increased card height (`400px`) and larger image container (`h-44`).
- Introduced hover lifts (`whileHover={{ y: -6 }}`) using spring physical response.
- Styled badges (category/inventory stock) using semi-transparent overlay backgrounds (`bg-brand-bg/60`) and high-end borders.
- Replaced basic currency texts with dark-light gradient fills and luxury label typography.
- Styled CTA buttons with spring tap animations (`whileTap={{ scale: 0.96 }}`) and premium hover transitions.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 5: Dashboard

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 5: Dashboard (Dealership Catalog).

### AI Response Summary
- Transformed the Hero section in `DashboardPlaceholder.jsx` to a cinematic `85vh` header with a dark overlay and radial vignette shading.
- Redesigned header typography using Playfair Display font variants and Outfit uppercase subtitles.
- Refined showroom grids and headings to use a consistent design language.
- Redesigned loader skeleton blocks to scale and shimmer alongside Phase 4 card dimensions.
- Styled pagination selectors to render as premium border-soft elements with red highlights and active transitions.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 6: Admin UI

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 6: Admin UI (Control Panel).

### AI Response Summary
- Upgraded the admin control banner with large, elegant header text and structured subtitle descriptions.
- Re-styled the "Add New Vehicle" CTA button in `AdminDashboard.jsx` to render with brand-red gradients, customized padding, and bold, uppercase text styles.
- Transformed the inventory display grid into a glassmorphic data table with a blur backing, soft borders, and smooth row hover colors.
- Redesigned table badges (stock metrics/availability status) to render in rounded container states with custom border lines and micro-contrast colors.
- Stylized administrative operations (Restock, Edit, Delete buttons) as premium custom pills with hover transition settings.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 7: Forms & Modals

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 7: Forms & Modals.

### AI Response Summary
- Upgraded `VehicleForm.jsx` and `RestockModal.jsx` to render inside semi-opaque modal backdrops (`bg-zinc-950/85 backdrop-blur-sm`).
- Styled modal wrapper containers with curved outline edges (`rounded-3xl`), card backgrounds (`bg-brand-card`), and entrance pop scaling.
- Replaced standard form labels with tracked uppercase tags (`tracking-widest text-[10px]`).
- Redesigned form input text fields, textareas, and select components with dark-light responsive shading, border glows, and custom select arrows.
- Restyled image dropzones and preview thumbnail containers.
- Formatted modal control CTAs (Cancel/Save buttons) as custom luxury operations.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 8: Footer

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 8: Footer.

### AI Response Summary
- Upgraded `Footer.jsx` layout spacing with deep padding top/bottom (`pt-20 pb-10`).
- Rearranged showroom index columns with clean `sm:grid-cols-2 md:grid-cols-4` spacing.
- Redesigned column headers to use tracked uppercase styling (`tracking-widest text-[10px]`).
- Structured customer care addresses and showroom hours as clear details matching luxury aesthetics.
- Added custom circular icon actions for social anchors with dynamic color transformations.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 9: Animations

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 9: Animations.

### AI Response Summary
- Integrated smooth entrance slide-up/fade animations in `Login.jsx` and `Register.jsx` cards.
- Polished overall Framer Motion transitions across pages, ensuring spring physical interactions match dealership luxury styling.
- Extended style overrides to authentication views, aligning text colors, input frames, and CTA buttons.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 10: Final Polish

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 10: Final Polish.

### AI Response Summary
- Verified absolute frontend compilation and build stability by successfully executing `npm run build` using the Rolldown Vite packager.
- Ran frontend code quality analysis using ESLint (`npm run lint`), fixing standard hook warnings and refresh conditions in Context files.
- Re-formatted codebase presentation with Prettier styles (`npm run format`).
- Verified zero business-logic regression errors by executing all Jest backend and integration tests.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Redesign Phase - Step 11: Public Landing Page

**Prompt**
Redesign UI/UX of Car Dealership Inventory System. Step 11: Public Landing Page.

### AI Response Summary
- Created `LandingPage.jsx` as a new public entry page, mounting it on `/`.
- Integrated the sports car Unsplash image in the landing page's full-screen Hero section.
- Designed an interactive Search Preview Bar that maps filters (Make, Category) directly to `/dashboard`.
- Programmed a 3-column Featured Vehicles showcase featuring luxury specs and smooth card hover lifts.
- Configured a clean Why Choose Us highlights panel, custom brand logo display strip, call-to-action blocks, and a detailed footer.
- Updated `Navbar.jsx` to declare an asynchronous scroll navigation system, supporting anchors (Home, About, Featured, Contact).
- Verified build compilation stability, clean linter warnings, and regression-free backend Jest tests.

### AI Usage Disclosure
This redesign step was implemented using Gemini AI assistance.

---

## Feature Expansion 1 - Sprint 14: Dealership Foundation

**Prompt**
# =====================================================
# FEATURE EXPANSION 1
# SPRINT 14 — DEALERSHIP FOUNDATION
# =====================================================

PROJECT

VeloceAuto - Car Dealership Inventory System

========================================================
BACKGROUND
========================================================

The application currently supports:

- User Authentication
- Admin Authentication
- Vehicle CRUD
- Vehicle Search
- Purchase
- Restock
- Image Upload
- Premium UI

A new feature requires the system to recommend vehicles available at nearby dealerships whenever the current dealership is out of stock.

This sprint prepares the backend for that feature.

No recommendation logic should be implemented in this sprint.

========================================================
OBJECTIVE
========================================================

Extend the existing architecture to support multiple dealerships while preserving all current functionality.

This sprint is strictly a foundation sprint.

========================================================
ARCHITECTURE REQUIREMENTS
========================================================

Maintain the existing architecture.

Continue using:

- Clean Architecture
- Repository Pattern
- Service Layer
- SOLID Principles
- Thin Controllers
- TDD

Do NOT rewrite existing modules.

Extend the current project naturally.

========================================================
DEALERSHIP MODEL
========================================================

Create a new Dealership model.

Suggested fields:

- name
- address
- city
- state
- country
- phone
- email (optional)
- latitude
- longitude
- createdAt
- updatedAt

Validation should follow the existing project conventions.

========================================================
VEHICLE CHANGES
========================================================

Modify the Vehicle model.

Add:

dealership

Type:

ObjectId

Reference:

Dealership

All existing vehicle functionality must continue working exactly as before.

========================================================
DATABASE
========================================================

Do NOT remove existing vehicles.

Support both:

Existing data

and

Vehicles assigned to dealerships.

If seed scripts exist, update them accordingly.

Create sample dealerships and assign sample vehicles.

========================================================
REPOSITORY LAYER
========================================================

Create:

DealershipRepository

Responsibilities:

- Create dealership
- Find by id
- Find all
- Find by city (if useful)
- Basic reusable query methods

No nearby recommendation logic.

========================================================
SERVICE LAYER
========================================================

Create:

DealershipService

Responsibilities:

- Validation
- Business rules
- Repository coordination

No recommendation logic.

========================================================
CONTROLLERS
========================================================

Only add what is required to support the foundation.

If internal-only functionality is sufficient for this sprint, avoid exposing unnecessary public APIs.

Do not build dealership management pages.

========================================================
TESTING (TDD)
========================================================

Write tests first.

Test:

✓ Dealership creation

✓ Vehicle can reference dealership

✓ Existing vehicle behavior still works

✓ Validation

✓ Repository methods

✓ Service methods

All previous tests must continue passing.

========================================================
BACKWARD COMPATIBILITY
========================================================

Do NOT break:

Authentication

Vehicle CRUD

Vehicle Search

Purchase

Restock

Image Upload

Frontend

Existing APIs

========================================================
CODE QUALITY
========================================================

Reuse existing patterns.

Avoid duplication.

Keep controllers thin.

Move business logic into services.

========================================================
GIT CHECKPOINTS
========================================================

Checkpoint 1

test: add dealership foundation tests

--------------------------------------------------------

Checkpoint 2

feat: add dealership model and vehicle relationship

--------------------------------------------------------

Checkpoint 3

feat: implement dealership repository and service

--------------------------------------------------------

Checkpoint 4

refactor: integrate dealership foundation into existing architecture

--------------------------------------------------------

Checkpoint 5

docs: update dealership foundation documentation

Each commit must include:

- Meaningful commit body
- AI usage disclosure
- Co-authored-by:
ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md

Add:

Feature Expansion 1

Dealership Foundation

Architecture Changes

Database Relationship

Append this sprint prompt to:

PROMPTS.md

Append this sprint prompt to:

newFeaturePrompts.md

Never overwrite either file.

========================================================
QUALITY REVIEW
========================================================

Before completing this sprint:

Run tests

Run lint

Verify all previous APIs

Verify frontend still works

Verify vehicle CRUD

Verify search

Verify purchase

Verify restock

Verify image upload

Remove:

console.log

TODO

FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Database Changes
2. Models Added
3. Repository Changes
4. Service Changes
5. Tests Added
6. Backward Compatibility Verification
7. Files Modified
8. Build Status
9. Git History

Stop after Sprint 14.

### AI Response Summary
- Created the Mongoose Dealership model (`Dealership.js`) with validations for address details and coordinates.
- Added a one-to-many relationship linking Vehicles to Dealerships.
- Created `DealershipRepository` to handle standard query methods and dealership instantiation.
- Created `DealershipService` validating coordinates using Joi schemas and coordinating database requests.
- Integrated validations into `vehicleValidators.js` and enabled population support in `VehicleRepository.js`.
- Updated backend vehicle seeding script (`seed-vehicles.js`) to create dummy dealerships and connect dummy vehicles.
- Documented feature expansion architecture and relations in `README.md`.
- Wrote and passed comprehensive unit, integration, and compatibility tests in `dealership.test.js`.

### AI Usage Disclosure
This sprint was implemented using Gemini AI assistance.

---

## Feature Expansion 1 - Sprint 15: Nearby Recommendation Engine

**Prompt**
# =====================================================
# FEATURE EXPANSION 1
# SPRINT 15 — NEARBY RECOMMENDATION ENGINE
# =====================================================

PROJECT

VeloceAuto - Car Dealership Inventory System

========================================================
BACKGROUND
========================================================

Sprint 14 introduced dealership support.

Vehicles are now associated with dealerships.

The next feature is to recommend nearby dealerships whenever a vehicle is out of stock.

This sprint implements ONLY the backend recommendation engine.

Do NOT implement frontend UI in this sprint.

========================================================
OBJECTIVE
========================================================

Implement the Nearby Recommendation API described in the feature specification.

The API should return:

1. Same vehicle recommendations.

2. Similar vehicle recommendations.

Each recommendation must include dealership information.

========================================================
FEATURE REQUIREMENTS
========================================================

The endpoint should only return recommendations when the requested vehicle is OUT OF STOCK.

If the vehicle quantity is greater than zero:

Return an empty recommendation list.

Do not calculate recommendations unnecessarily.

========================================================
API
========================================================

Create

GET /api/vehicles/:id/nearby

Response should follow existing API response conventions.

========================================================
RECOMMENDATION RULES
========================================================

Step 1

Load requested vehicle.

If vehicle not found:

Return existing Not Found response.

--------------------------------------------------------

Step 2

If

quantity > 0

Return

sameCars = []

similarCars = []

--------------------------------------------------------

Step 3

Find SAME vehicles.

Requirements:

- Same make
- Same model
- Different dealership
- quantity > 0

--------------------------------------------------------

Step 4

Find SIMILAR vehicles.

Requirements:

- Same category
- Different dealership
- quantity > 0
- Price within a reasonable configurable range (for example ±20%)

Do not duplicate vehicles already returned in sameCars.

--------------------------------------------------------

Step 5

Sort recommendations.

Closer dealerships should appear before farther dealerships.

Use dealership latitude and longitude.

Implement reusable distance calculation logic.

========================================================
RESPONSE FORMAT
========================================================

Return

{

sameCars: [

{

vehicle

dealership

distance

}

],

similarCars: [

{

vehicle

dealership

distance

}

]

}

Populate dealership information.

Do not expose unnecessary database fields.

========================================================
SERVICE LAYER
========================================================

Business logic belongs in VehicleService.

Extract reusable helpers when appropriate.

Distance calculation should NOT be inside controllers.

========================================================
REPOSITORY LAYER
========================================================

Extend existing repositories.

Avoid duplicated queries.

Repository methods should be reusable.

========================================================
CONTROLLERS
========================================================

Controllers should only:

Validate request.

Call service.

Return response.

========================================================
TESTING (TDD)
========================================================

Write tests FIRST.

Required tests:

✓ vehicle not found

✓ vehicle in stock returns empty recommendations

✓ same vehicle recommendations

✓ similar vehicle recommendations

✓ same vehicles returned before similar vehicles

✓ excludes current dealership

✓ excludes out-of-stock vehicles

✓ includes dealership information

✓ recommendations sorted by distance

✓ empty response when no alternatives exist

All previous tests must continue passing.

========================================================
BACKWARD COMPATIBILITY
========================================================

Do NOT modify:

Authentication

Purchase

Restock

Vehicle CRUD

Vehicle Search

Image Upload

Frontend

Existing API responses

========================================================
CODE QUALITY
========================================================

Reuse existing architecture.

Avoid duplicated filtering logic.

Keep services focused.

Extract helper utilities where appropriate.

========================================================
GIT CHECKPOINTS
========================================================

Checkpoint 1

test: add nearby recommendation API tests

--------------------------------------------------------

Checkpoint 2

feat: implement nearby recommendation endpoint

--------------------------------------------------------

Checkpoint 3

feat: implement recommendation engine and distance calculation

--------------------------------------------------------

Checkpoint 4

refactor: improve recommendation service and repository

--------------------------------------------------------

Checkpoint 5

docs: document nearby recommendation API

Each commit must include:

- Meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md

Add:

Nearby Recommendation API

Recommendation Rules

Distance Sorting

Append this sprint prompt to:

PROMPTS.md

Append this sprint prompt to:

newFeaturePrompts.md

Never overwrite either file.

========================================================
QUALITY REVIEW
========================================================

Before completing:

Run tests

Run lint

Verify all previous APIs

Verify purchase

Verify search

Verify restock

Verify image upload

Verify dealership relationships

Remove:

console.log

TODO

FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. API Added
2. Recommendation Rules Implemented
3. Repository Changes
4. Service Changes
5. Distance Calculation
6. Tests Added
7. Backward Compatibility Verification
8. Files Modified
9. Build Status
10. Git History

Stop after Sprint 15.

### AI Response Summary
- Created a new integration test suite (`recommendation.test.js`) verifying robust handling of out-of-stock suggestions and distance sorting.
- Configured new route `GET /api/vehicles/:id/nearby` mapping to `vehicleController.getNearbyRecommendations`.
- Implemented `calculateHaversineDistance` in a new geography utility module (`geo.js`).
- Implemented `getNearbyRecommendations` in `VehicleService.js` to structure same/similar groupings, filters, and distance sorting.
- Encapsulated DB lookups in the repository layer, adding `findSameVehicles` and `findSimilarVehicles` in `VehicleRepository.js`.
- Required the `Dealership` model inside `Vehicle.js` to ensure the schema is registered with Mongoose on bootstrap.
- Updated `README.md` to document the Nearby Recommendation API specifications, recommendation criteria, and proximity calculations.

### AI Usage Disclosure
This sprint was implemented using Gemini AI assistance.

---

## Feature Expansion 1 - Sprint 16: Nearby Dealership Experience

**Prompt**
# =====================================================
# FEATURE EXPANSION 1
# SPRINT 16 — NEARBY DEALERSHIP EXPERIENCE
# =====================================================

PROJECT

VeloceAuto - Car Dealership Inventory System

========================================================
BACKGROUND
========================================================

Sprint 15 implemented the backend recommendation engine.

Vehicles now support nearby recommendations through:

GET /api/vehicles/:id/nearby

This sprint integrates the frontend experience described in the feature specification.

No backend recommendation logic should be modified unless necessary to fix defects.

========================================================
OBJECTIVE
========================================================

When a shopper views an OUT OF STOCK vehicle, present nearby dealerships that have the same vehicle or a similar vehicle available.

The UI should help the shopper continue their journey instead of reaching a dead end.

========================================================
FEATURE REQUIREMENTS
========================================================

Display recommendations ONLY when

vehicle.quantity === 0

If the vehicle is available

Do NOT display the recommendation section.

========================================================
API INTEGRATION
========================================================

Consume

GET /api/vehicles/:id/nearby

Handle:

- Loading
- Success
- Empty response
- Error state

Reuse the existing API service architecture.

========================================================
UI SECTION
========================================================

Create a new section titled:

Available Nearby

Place it directly below the vehicle details or purchase area.

Maintain the existing design system.

Support both Dark Mode and Light Mode.

========================================================
DISPLAY ORDER
========================================================

Display:

1.

Same Vehicle

(first)

2.

Similar Vehicles

(second)

Separate them visually.

Suggested headings:

Same Vehicle Available Nearby

Similar Vehicles You May Like

Do NOT mix the two groups together.

========================================================
RECOMMENDATION CARD
========================================================

Each recommendation should display:

Vehicle

- Image
- Make
- Model
- Category
- Price

Dealership

- Name
- Address
- City
- Phone

Distance

Display:

X km away

Use the distance returned by the backend.

Do NOT recalculate distance in the frontend.

========================================================
EMPTY STATE
========================================================

If no recommendations exist

Display a friendly message.

Example:

No nearby dealerships currently have this vehicle or a similar one in stock.

Use an attractive empty-state illustration or icon if appropriate.

========================================================
LOADING STATE
========================================================

While fetching recommendations

Display skeleton loaders.

Do not leave blank space.

========================================================
ERROR STATE
========================================================

If the request fails

Display a friendly message.

Do not break the page.

========================================================
RESPONSIVENESS
========================================================

Desktop

Two-column recommendation cards where appropriate.

Tablet

Adaptive layout.

Mobile

Single-column cards.

No horizontal scrolling.

========================================================
DESIGN
========================================================

Follow the existing premium dealership design.

Reuse:

Buttons

Cards

Typography

Spacing

Animations

Dark/Light Theme

Use subtle Framer Motion animations.

Examples:

Fade In

Slide Up

Hover Elevation

========================================================
ACCESSIBILITY
========================================================

Maintain:

ARIA labels

Keyboard navigation

Focus indicators

Semantic HTML

Color contrast

========================================================
TESTING
========================================================

Add frontend tests where applicable.

Verify:

✓ recommendations shown only for out-of-stock vehicles

✓ same vehicles appear first

✓ similar vehicles appear second

✓ loading state

✓ empty state

✓ error state

✓ responsive rendering

All existing frontend tests must continue passing.

========================================================
BACKWARD COMPATIBILITY
========================================================

Do NOT modify:

Authentication

Purchase Flow

Search

Dashboard

Admin Features

Image Upload

Backend Recommendation Logic

========================================================
CODE QUALITY
========================================================

Reuse existing components.

Extract reusable recommendation components where appropriate.

Avoid duplicated UI.

========================================================
GIT CHECKPOINTS
========================================================

Checkpoint 1

test: add nearby recommendation frontend tests

--------------------------------------------------------

Checkpoint 2

feat: integrate nearby recommendation API

--------------------------------------------------------

Checkpoint 3

feat: implement recommendation cards and states

--------------------------------------------------------

Checkpoint 4

refactor: improve recommendation UI components

--------------------------------------------------------

Checkpoint 5

docs: document nearby dealership feature

Each commit must include:

- Meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md

Add:

Nearby Dealership Experience

Recommendation UI

Loading / Empty / Error States

Append this sprint prompt to:

PROMPTS.md

Append this sprint prompt to:

newFeaturePrompts.md

Never overwrite either file.

========================================================
QUALITY REVIEW
========================================================

Before completing:

Run tests

Run lint

Verify recommendation flow

Verify existing purchase flow

Verify vehicle search

Verify admin features

Verify image upload

Verify responsiveness

Verify dark mode

Verify light mode

Remove:

console.log

TODO

FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Frontend Changes
2. API Integration
3. Recommendation Components
4. Loading / Empty / Error States
5. Tests Added
6. Responsive Improvements
7. Accessibility Improvements
8. Build Status
9. Files Modified
10. Git History

Stop after Sprint 16.

### AI Response Summary
- Configured Vitest and JSDOM settings inside `vite.config.js` and established `setup.js` configurations.
- Created `NearbyRecommendations.test.jsx` verifying out-of-stock validation rules, same vs similar grouping layouts, loading skeletons, empty states, and API error states.
- Implemented `NearbyRecommendations.jsx` to fetch alternative recommendations from `GET /api/vehicles/:id/nearby` on the frontend, featuring loading card skeletons, error messages, and a friendly empty state.
- Created `VehicleDetailsModal.jsx` representing a details view specs sheet for cars. Wired it to select catalog cards and render specs details. Integrated `NearbyRecommendations` directly below the details / purchase panel.
- Refined test queries to avoid ambiguity matching dealership names versus address text.
- Formatted documents and validated that Vite production builds compile correctly.

### AI Usage Disclosure
This sprint was implemented using Gemini AI assistance.

---

## Feature Expansion 1 - Sprint 17: Automatic Dealership Assignment

### Objectives
Modify the vehicle creation flow so that every new vehicle is automatically assigned to the logged-in admin's dealership. The frontend must never send or select a dealership when creating a vehicle.

### Prompts
1. Design database model updates to support mapping user accounts to dealerships using `dealershipId`.
2. Update create vehicle route and repository methods on the backend to dynamically retrieve the creator admin's `dealershipId` and link the new vehicle to it.
3. Exclude any client-supplied `dealership` or `dealershipId` attributes from incoming requests to prevent spoofing.
4. Refactor the frontend vehicle creation form to remove all dealership inputs and drop selection fields.

### AI Response Summary
- Added `dealershipId` reference to the `User` schema.
- Updated `VehicleService.js` to look up the creator admin and automatically assign `vehicle.dealership = admin.dealershipId`, throwing `NO_ASSOCIATED_DEALERSHIP` if the admin lacks an associated dealership mapping.
- Handled `NO_ASSOCIATED_DEALERSHIP` inside `vehicleController.js` to return `400 Bad Request` validation error.
- Updated `AdminDashboard.jsx` form submission handler to filter out `dealership` and `dealershipId` inputs from the client payload.

---

## Feature Expansion 1 - Sprint 18: Public Showroom & Protected Purchase

### Objectives
Allow anonymous showroom guests to browse, search, and filter the vehicle catalog and view nearby recommendations without authentication. Require authentication only when attempting to purchase a vehicle, and gracefully redirect unauthenticated purchase attempts to the login flow while preserving user context.

### Prompt
```text
# =====================================================
# FEATURE EXPANSION 1
# SPRINT 18 — PUBLIC INVENTORY & PROTECTED PURCHASE
# =====================================================

PROJECT

VeloceAuto - Car Dealership Inventory System

========================================================
BACKGROUND
========================================================

Currently, authentication is required before users can access the inventory.

The application should instead allow anyone to browse available vehicles.

However, purchasing a vehicle must remain a protected action.

This improves the shopping experience while maintaining secure purchasing.

========================================================
OBJECTIVE
========================================================

Allow anonymous visitors to:

- View the inventory
- Search vehicles
- Filter vehicles
- View vehicle details
- View nearby availability

Require authentication only when attempting to purchase a vehicle.

========================================================
FUNCTIONAL REQUIREMENTS
========================================================

Public users should be able to:

✓ Browse inventory

✓ Search vehicles

✓ Filter vehicles

✓ View vehicle details

✓ View nearby recommendations

without signing in.

========================================================
PURCHASE AUTHORIZATION
========================================================

Purchasing must require authentication.

If an unauthenticated user clicks:

Buy Now

or

Purchase

The application should:

1.

Prevent purchase.

2.

Redirect to Login

OR

Open Login Modal

(depending on the existing application design)

3.

After successful login,

return the user to the same vehicle.

========================================================
BACKEND
========================================================

Update route protection.

Public routes:

GET /api/vehicles

GET /api/vehicles/:id

GET /api/vehicles/search

GET /api/vehicles/:id/nearby

Protected routes:

POST purchase

Vehicle CRUD

Restock

Admin operations

========================================================
FRONTEND
========================================================

Visitors should access the inventory without authentication.

Vehicle cards should behave normally.

Vehicle Details should remain accessible.

========================================================
PURCHASE BUTTON
========================================================

Authenticated user

↓

Show

Buy Now

Unauthenticated user

↓

Show

Login to Purchase

OR

Buy Now

which redirects to Login

The design should match the existing UI.

========================================================
USER EXPERIENCE
========================================================

The user should never lose context.

Example:

Visitor

↓

Views Toyota Corolla

↓

Clicks Buy Now

↓

Login

↓

Returns to Toyota Corolla

↓

Completes purchase

========================================================
SECURITY
========================================================

Do NOT rely on frontend checks.

Backend must still verify authentication before processing a purchase.

Anonymous purchase requests must return:

401 Unauthorized

========================================================
TESTING (TDD)
========================================================

Write tests first.

Required tests:

✓ anonymous users can browse inventory

✓ anonymous users can search vehicles

✓ anonymous users can view vehicle details

✓ anonymous users can view nearby recommendations

✓ anonymous users cannot purchase

✓ authenticated users can purchase

✓ unauthorized purchase returns 401

✓ existing admin functionality still works

All previous tests must continue passing.

========================================================
BACKWARD COMPATIBILITY
========================================================

Do NOT modify:

Admin Login

Vehicle CRUD

Restock

Nearby Recommendation Engine

Automatic Dealership Assignment

Image Upload

========================================================
CODE QUALITY
========================================================

Reuse existing authentication middleware.

Avoid duplicated authorization logic.

Keep controllers thin.

========================================================
GIT CHECKPOINTS
========================================================

Checkpoint 1

test: add public inventory authorization tests

--------------------------------------------------------

Checkpoint 2

feat: allow public inventory browsing

--------------------------------------------------------

Checkpoint 3

feat: protect purchase endpoint

--------------------------------------------------------

Checkpoint 4

feat: redirect anonymous users to login before purchase

--------------------------------------------------------

Checkpoint 5

docs: update authentication flow documentation

Each commit must include:

- Meaningful commit body
- AI usage disclosure
- Co-authored-by: ChatGPT <AI@users.noreply.github.com>

========================================================
DOCUMENTATION
========================================================

Update README.md

Add:

Public Inventory Browsing

Protected Purchase Flow

Authentication Changes

Append this sprint prompt to:

PROMPTS.md

Append this sprint prompt to:

newFeaturePrompts.md

Never overwrite either file.

========================================================
QUALITY REVIEW
========================================================

Before completing:

Run tests

Run lint

Verify public browsing

Verify protected purchase

Verify admin operations

Verify nearby recommendations

Verify responsive behavior

Remove:

console.log

TODO

FIXME

========================================================
SPRINT SUMMARY
========================================================

Return:

1. Public Routes
2. Protected Routes
3. Backend Changes
4. Frontend Changes
5. Authentication Flow
6. Tests Added
7. Backward Compatibility Verification
8. Files Modified
9. Build Status
10. Git History

Stop after Sprint 18.
```

### AI Response Summary
- Removed `authenticateUser` middleware from listing, search, details, and nearby recommendations endpoints on the backend.
- Created `publicInventory.test.js` verifying anonymous access and purchase authorization constraints.
- Refactored `search.test.js` and `recommendation.test.js` to expect 200 OK for public request scenarios.
- Created `Layout.jsx` shell component to house common Navbar/Footer rendering.
- Nested public `/dashboard` route alongside protected `/profile` and `/admin` routes in `App.jsx`.
- Cleaned up `ProtectedRoute.jsx` to delegate layout duties to `Layout.jsx` wrapper.
- Updated `VehicleCard.jsx` and `VehicleDetailsModal.jsx` to render "Login to Purchase" when unauthenticated and navigate to login.
- Modified `Login.jsx` to navigate to the target route stored in the router state after authentication.
- Configured `DashboardPlaceholder.jsx` to parse context restoration states, open target modal details, and execute auto-purchasing.

### AI Usage Disclosure
This sprint was implemented using Gemini AI assistance.

- Added comprehensive integration tests in `tests/vehicles/assignment.test.js` validating all requirements.
- Updated existing test suites to associate mock admin users with dealerships.
