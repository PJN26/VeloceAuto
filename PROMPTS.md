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