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

