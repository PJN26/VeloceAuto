# Car Dealership Inventory System

## Project Overview

A full-stack Car Dealership Inventory System built using the MERN stack following Test-Driven Development (TDD), SOLID principles, Clean Architecture, and RESTful API design.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Jest
- Supertest

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- TanStack Query
- React Router

## Development Methodology

- Test Driven Development (TDD)
- Clean Architecture
- SOLID Principles
- Repository Pattern
- Conventional Commits

## Project Status

🚧 Planning Phase

## Project Architecture

The backend follows a layered architecture:

```
Routes
↓

Controllers
↓

Services
↓

Repositories
↓

MongoDB
```

Authentication is handled using JWT, and authorization is enforced through role-based middleware for Admin and Customer users.

## Development Process

This project is developed using Test-Driven Development (TDD).

Each feature follows:

1. Write failing tests (Red)
2. Implement the minimum code to pass (Green)
3. Refactor while keeping tests passing (Refactor)

The backend follows a layered architecture:

Routes
→ Controllers
→ Services
→ Repositories
→ MongoDB

Conventional Commits are used throughout the project to document the development process.