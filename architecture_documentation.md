# System Architecture & Implementation Plan: Car Dealership Inventory System

This document outlines the production-ready system architecture and design specifications for the Car Dealership Inventory System, utilizing Node.js/Express, React, and MongoDB.

---

## 1. Functional Requirements

The Car Dealership Inventory System must provide the following features based on user roles (Admin and Customer):

### Authentication & Authorization
*   **User Registration**: Allows guests to create accounts as Customers. Admins are either seeded or created via a secure configuration flag/script.
*   **User Login**: Authenticates users using email and password, returning a stateless JWT.
*   **Role-Based Access Control (RBAC)**: Distinguishes between `Admin` and `Customer` roles for system operations.

### Vehicles Catalog Management
*   **Add Vehicle** *(Admin Only)*: Register a new vehicle specifying make, model, category, price, and initial quantity.
*   **Update Vehicle** *(Admin Only)*: Edit details of existing vehicles (e.g., modifying price or changing details).
*   **Delete Vehicle** *(Admin Only)*: Soft-delete or hard-delete a vehicle from the active inventory catalog.
*   **View Catalog** *(Admin & Customer)*: Retrieve all available vehicles with details.
*   **Search and Filter** *(Admin & Customer)*: Find vehicles using search criteria (make, model, category, price range).

### Inventory & Transaction Operations
*   **Purchase Vehicle** *(Customer Only)*: Buy a vehicle. This operation must check available stock, decrement the vehicle's quantity by the purchased amount, and create a sales record. Must be transactional to prevent race conditions (double spending/buying stock that is out).
*   **Restock Vehicle** *(Admin Only)*: Add stock to an existing vehicle's inventory, incrementing the quantity.

### UI Dashboards
*   **Login/Register View**: Secure, responsive interfaces with validation.
*   **Vehicle Dashboard**: General customer interface for searching, filtering, and checking out/purchasing.
*   **Admin Dashboard**: Administration console for CRUD operations on vehicles, viewing transaction summaries, and restock management.

---

## 2. Non-Functional Requirements

### Performance & Latency
*   **Response Times**: Under 200ms for read endpoints under normal load, achieved through MongoDB index optimization.
*   **Data Consistency**: Strict stock balance checks at the repository/database level to ensure inventory is never oversold.

### Scalability
*   **Stateless Backend**: Express APIs run without storing session state. All session information resides in the client-held JWT, allowing horizontal backend scaling behind a load balancer.
*   **Database Scaling**: Ready for MongoDB Atlas sharding and replica set configuration (primary for writes, secondary nodes for reads).

### Security
*   **Password Protection**: Argon2id or bcrypt (with salt round cost factor 12) for secure hashing.
*   **Transport Security**: HTTPS mandatory in all environments.
*   **Protection Headers**: Use of Helmet to enforce secure headers (HSTS, CSP, X-Frame-Options, etc.).
*   **API Security**: Implement rate limiting for auth endpoints (max 100 requests per 15 minutes per IP) to mitigate brute-force attempts. Prevent NoSQL Injection via database sanitization middleware.

### Reliability & Availability
*   **Graceful Shutdown**: The Node.js process must intercept termination signals (`SIGTERM`, `SIGINT`) to clean up database connections and finish active request executions before exiting.
*   **Health Checks**: Expose a `/health` endpoint to monitor process and database connectivity.

### Maintainability
*   **Code Style & Linting**: Enforcement of ESLint and Prettier.
*   **Testing Coverage**: Strict TDD methodology targeting high test coverage (>85%) on services, repositories, and controllers.

---

## 3. High-Level Architecture

The system utilizes a modern decoupled Client-Server architecture:

```mermaid
graph TD
    Client[React Frontend - Vite + Tailwind] <-->|HTTPS / REST API + JWT| Gateway[Express API Gateway / Middleware]
    
    subgraph Express Backend (Node.js)
        Gateway --> Controllers[Controller Layer]
        Controllers -->|DTO / Domain Objects| Services[Service Layer - Business Logic]
        Services -->|Abstract Interface calls| Repositories[Repository Layer - Data Access]
    end
    
    subgraph Data Tier
        Repositories <--> ODM[Mongoose ODM]
        ODM <--> Database[(MongoDB Database)]
    end

    style Client fill:#61dafb,stroke:#333,stroke-width:2px
    style Express Backend (Node.js) fill:#83cd29,stroke:#333,stroke-width:2px
    style Database fill:#4db33d,stroke:#333,stroke-width:2px
```

### Flow of Execution (Clean Architecture)
1.  **Request Layer**: The React SPA sends an HTTP request with a JWT in the `Authorization` header.
2.  **Middleware Pipeline**: The request passes through security middleware (Helmet, CORS), route rate-limiters, the authentication checker, and body validation schemas (Joi).
3.  **Controller Layer**: Receives the cleaned input. Extracts route parameters and request body, mapping them to plain JavaScript objects. Coordinates the correct **Service** function call and returns standard JSON payloads (e.g., status `200 OK` or formatting standard errors).
4.  **Service Layer**: Represents the pure business rules. Decoupled from HTTP structures (no Express `req` or `res` objects allowed in this layer). It verifies business domain constraints (e.g., "Is the user allowed to purchase?", "Is there enough inventory?"). Orchestrates multiple repositories if necessary.
5.  **Repository Layer**: Interacts directly with Mongoose models to retrieve or persist documents. This decouples the database schemas and ODM details from the domain business logic.
6.  **Database**: MongoDB persists and queries the tables.

---

## 4. Folder Structure

A clean separation of concerns dictates the directory layout. The project is split into separate root-level backend and frontend workspaces (or a monorepo setup):

```
car-dealership-inventory/
├── backend/
│   ├── src/
│   │   ├── config/             # Database connection, environment variable loaders
│   │   ├── middleware/         # Auth, Error handlers, Joi validation adapters, rate limiters
│   │   ├── models/             # Mongoose schemas (data definitions)
│   │   ├── controllers/        # HTTP controllers (extract params, call services)
│   │   ├── services/           # Domain business logic (pure JS, no Express objects)
│   │   ├── repositories/       # Mongoose abstraction logic
│   │   ├── routes/             # Express route definitions mapping to controllers
│   │   ├── utils/              # Custom errors, helpers, logger configurations
│   │   └── app.js              # Express app instantiation and middleware mapping
│   │   └── server.js           # Server listener (starts database connection, handles graceful shutdown)
│   ├── tests/
│   │   ├── unit/               # Service and repository isolated unit tests (mocks)
│   │   ├── integration/        # API endpoint testing using Supertest & Jest
│   │   └── setup.js            # Global test setup environment (e.g., Mongo Memory Server)
│   ├── .env.example
│   ├── .eslintrc.json
│   ├── .prettierrc
│   ├── jest.config.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/             # Images, global style files
│   │   ├── components/         # Reusable presentation UI elements (Buttons, Inputs, Cards)
│   │   ├── context/            # AuthContext, Global state providers
│   │   ├── hooks/              # Custom React hooks (e.g., useAuth, useVehicles)
│   │   ├── layouts/            # Shared layouts (Navbar, Sidebar, DashboardLayout)
│   │   ├── pages/              # Page components (Login, Register, AdminDashboard, Dashboard)
│   │   ├── services/           # HTTP API client modules using Axios (interceptor config)
│   │   ├── utils/              # Formatting helpers, routing guards (ProtectedRoutes)
│   │   ├── App.jsx             # Root router setup & context nesting
│   │   └── main.jsx            # DOM mounting
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .eslintrc.json
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 5. Backend Architecture Detail

```mermaid
classDiagram
    class Controller {
        +register(req, res)
        +login(req, res)
        +getProfile(req, res)
        +create(req, res)
        +list(req, res)
        +search(req, res)
        +getById(req, res)
        +update(req, res)
        +delete(req, res)
        +purchase(req, res)
        +restock(req, res)
    }
    class Service {
        +registerUser(userData)
        +loginUser(email, password)
        +getUserProfile(id)
        +createVehicle(vehicleData, userId)
        +getVehicleById(id)
        +listVehicles(filters, options)
        +updateVehicle(id, updateData, userId)
        +purchaseVehicle(id)
        +restockVehicle(id, quantity)
        +deleteVehicle(id)
    }
    class Repository {
        +create(userDataOrVehicleData)
        +findByEmail(email)
        +findByVin(vin)
        +findById(id)
        +find(filters, options)
        +count(filters)
        +update(id, updateData)
        +decrementQuantity(id)
        +incrementQuantity(id, quantity)
        +delete(id)
    }
    class Database {
        +Mongoose.Schema
    }
    Controller --> Service : Calls
    Service --> Repository : Calls
    Repository --> Database : Accesses
```

### The Separation Rule
*   **Controllers** read the request (e.g. `req.body`, `req.params`, `req.user.id`), call a service method, and format the output (e.g., `res.status(201).json(data)`).
*   **Services** contain pure logic, executing steps like checking if user already exists, comparing hashes, checking inventory balances, calculating invoice totals, and calling repositories.
*   **Repositories** call Mongoose methods like `User.findOne()`, `Vehicle.findByIdAndUpdate()`, etc. If database interactions change from MongoDB to another database later, only this layer is refactored.

---

## 6. Frontend Architecture Detail

The React SPA utilizes component-driven state architecture structured around high-performance custom hooks:

```
[UI Components] ──> [Custom Hooks (useAuth, useVehicles)] ──> [Axios API Client Services] ──> [Express API Gateway]
```

### Key Elements:
*   **Routing Guard Pattern**: A wrapper component (`ProtectedPage`) inspects the user role from `AuthContext`. If the user is unauthenticated, they are redirected to `/login`. If they lack authorization (e.g., a customer attempting to access `/admin`), they are redirected to `/dashboard` with an error message.
*   **Central Authentication State**: The `AuthContext` handles login, token persistence (in state or memory, matching token expiry), decoding user payload, and logouts.
*   **State Control Flow**: Pages do not execute Axios calls directly. Pages utilize custom API services (e.g., `vehicleService.js`), passing data down into components.

---

## 7. Database Design

MongoDB is selected for schema flexibility, high-performance querying, and scalability. Relationships are structured via object reference (`ObjectId`) links. 

To manage critical purchase operations where quantity must decrement reliably, MongoDB's **ACID transaction operations** (sessions) are implemented to avoid inventory race-conditions.

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "admin | manager | customer"
        date createdAt
        date updatedAt
    }
    VEHICLES {
        ObjectId _id PK
        string vin UK
        string make
        string model
        string category
        number price
        number quantity
        ObjectId createdBy FK
        date createdAt
        date updatedAt
    }

    USERS ||--o{ VEHICLES : "creates"
```

---

## 8. Collections Schema Specification

### 1. `users` Collection
Contains user records, credentials, and authorization roles.
```javascript
{
  _id: ObjectId,
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'manager', 'admin'], default: 'customer' },
  createdAt: Date,
  updatedAt: Date
}
```

### 2. `vehicles` Collection
Stores full vehicle profiles, catalog parameters, and real-time inventory balances.
```javascript
{
  _id: ObjectId,
  make: { type: String, required: true },
  model: { type: String, required: true },
  category: { type: String },
  year: { type: Number, required: true },
  vin: { type: String, required: true, unique: true },
  color: { type: String },
  price: { type: Number, required: true },
  mileage: { type: Number, default: 0 },
  fuelType: { type: String },
  transmission: { type: String },
  bodyType: { type: String },
  status: { type: String, enum: ['available', 'reserved', 'sold'], default: 'available' },
  description: { type: String },
  image: { type: String, default: '' },
  images: { type: [String], default: [] },
  createdBy: { type: ObjectId, ref: 'User', required: true },
  quantity: { type: Number, default: 0 },
  createdAt: Date,
  updatedAt: Date
}
```

---

## 9. Authentication Flow

Secure stateless authentication is handled via JSON Web Tokens:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client App
    actor API as Express API
    actor DB as MongoDB

    Client->>API: POST /api/auth/login {email, password}
    API->>DB: Query user by email
    DB-->>API: User Record with Password Hash
    API->>API: Verify Password (bcrypt.compare)
    alt Invalid Credentials
        API-->>Client: HTTP 401 (Invalid credentials)
    else Valid Credentials
        API->>API: Generate JWT (Payload: id, role)
        API-->>Client: HTTP 200 { token, user: {name, email, role} }
    end
    
    note over Client, API: Subsequent Request to Protected API Route
    Client->>API: GET /api/vehicles (Header: Authorization: Bearer <token>)
    API->>API: Verify JWT & extract payload
    alt Token expired / invalid
        API-->>Client: HTTP 401 (Unauthorized)
    else Token Valid
        API->>DB: Perform Action (Retrieve database records)
        DB-->>API: Query Result
        API-->>Client: HTTP 200 [Vehicles List]
    end
```

---

## 10. API Endpoints Overview

All URLs are prefixed with `/api`. Payload and response payloads are standard JSON structures.

### Authentication Endpoints
| HTTP Verb | Route | Auth Required | Request Body | Description |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/auth/register` | Public | `{name, email, password}` | Registers a customer. Returns user object. |
| **POST** | `/auth/login` | Public | `{email, password}` | Verifies credentials. Returns JWT & user profile. |
| **GET** | `/auth/profile` | Yes | None | Retrieves the authenticated user's profile details. |

### Vehicle Catalog Endpoints
| HTTP Verb | Route | Auth Required | Request Body / Query Params | Description |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/vehicles` | Admin | `{make, model, category, price, quantity}` | Creates a new vehicle record. |
| **GET** | `/vehicles` | Customer/Admin | `?make=Toyota&category=SUV&minPrice=20000` | Query/Filter the active vehicles inventory list. |
| **GET** | `/vehicles/:id` | Customer/Admin | None | Retrieves detailed metadata of a specific vehicle. |
| **PUT** | `/vehicles/:id` | Admin | `{make, model, category, price}` | Modifies detailed parameters of a vehicle catalog item. |
| **DELETE** | `/vehicles/:id` | Admin | None | Deletes a vehicle entry permanently or soft-deletes. |

### Inventory & Purchasing Endpoints
| HTTP Verb | Route | Auth Required | Request Body | Description |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/vehicles/:id/purchase` | Customer | `{quantity}` | Purchases vehicle. Validates inventory, decreases stock, logs transaction. |
| **POST** | `/vehicles/:id/restock` | Admin | `{quantity}` | Adds vehicle quantity to the inventory catalog. |

---

## 11. Error Handling Strategy

An elegant architecture guarantees that failures are gracefully captured, logged, and formatted into clean JSON.

```mermaid
graph TD
    Request[Request] --> RouteHandler[Route/Controller]
    RouteHandler -->|Throws AppError| GlobalErrorHandler[Global Error Handler Middleware]
    RouteHandler -->|Throws Unexpected Error| GlobalErrorHandler
    GlobalErrorHandler -->|Process AppError| ClientResponse[Client Receives Structured JSON]
    GlobalErrorHandler -->|Process Unexpected Error| SystemLog[Log details to Winston/Pino] --> ClientMaskedResponse[Client Receives HTTP 500 'Internal Server Error']
```

### Backend Error Classes
We construct a base operational error wrapper `AppError` derived from `Error`:
```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Handled system operational error (e.g. invalid inputs, missing resources)
    Error.captureStackTrace(this, this.constructor);
  }
}
```

### Express Global Middleware Handler
The global handler catches all uncaught execution exceptions and filters details:
*   **Operational Errors (`isOperational: true`)**: Send descriptive, user-facing error response payload to client.
*   **Programming Errors (Uncaught native errors, connection failures)**: Log the traceback details to the logging provider. Hide structural internals from the HTTP client by returning a generic standard: `"Something went wrong. Please try again."` response.

---

## 12. Validation Strategy

Inputs must be structurally validated before entering logic domains. Validation is managed asynchronously:

```
Request Body ──> [Joi Validation Middleware] ──> Validation Passed? 
                                                        │
                                        ┌───────────────┴───────────────┐
                                       YES                              NO
                                        ▼                               ▼
                              [Controller Execution]       [Abort Request: Return 400 Bad Request]
```

### Schema Enforcement (Backend)
Using a library like `Joi`, schemas validate parameters, body, and query payloads.
```javascript
// Validation Schema Example for Vehicle Creation
const createVehicleSchema = Joi.object({
  make: Joi.string().trim().required().messages({ 'any.required': 'Make is required.' }),
  model: Joi.string().trim().required(),
  category: Joi.string().trim().required(),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().min(0).required()
});
```

*   **Custom Middleware Handler**: Intercepts request routes, executes verification against target schema, and rejects requests early with `400 Bad Request` if validations fail.

---

## 13. Security Best Practices

To protect client assets and ensure production readiness, the system integrates a defense-in-depth layout:

1.  **Transport Protection**: Mandatory SSL termination configured at reverse proxy. Secure Cookie flags (`HttpOnly`, `Secure`, `SameSite=Strict`) deployed.
2.  **NoSQL Injection Safeguard**: Intercept raw body scopes via `express-mongo-sanitize` to strip parameter properties prefixing with special query signs like `$` or `.`.
3.  **HTTP Safety Headers**: Integrated via `Helmet.js` to block:
    *   X-Content-Type-Options: `nosniff`
    *   Strict-Transport-Security (HSTS)
    *   Referrer-Policy: `no-referrer`
    *   X-Frame-Options: `DENY`
4.  **CORS Rules**: Whitelist specific production origins (e.g. client domain) inside CORS middleware configuration.
5.  **Environment Security**: API secrets, database URIs, salt generation parameters, and JWT secrets are managed via dynamic Environment Variables loaded at application launch, never committed to git storage.

---

## 14. Logging Strategy

Structured, contextual logging is central to monitoring production execution:

*   **Logging Engine**: Implement `Winston` or `Pino` to create JSON logs.
*   **Levels Configured**:
    *   `error`: Triggered during unhandled exceptions, network failures, database connection errors.
    *   `warn`: Access denials, failed password inputs, rate-limiting triggers.
    *   `info`: Application bootstrap events, API connections, server startup state.
*   **Standard Request Logger**: `Morgan` integrated to print HTTP status metrics and latencies in non-production environments.
*   **Data Masking**: Logger configurations are strictly formatted to intercept logs and remove properties containing `password`, `token`, `cardNumber`, or `authorization` tags before output.

---

## 15. Testing Strategy (Test Driven Development)

The project uses Jest as the main test orchestrator combined with Supertest for API endpoint evaluation.

```
TDD Iteration Loop:
[Red Phase: Write failing integration test] 
    └──> [Green Phase: Implement minimal route logic to pass test] 
            └──> [Refactor Phase: Clean code, align with clean architecture patterns]
```

### Testing Categories
1.  **Unit Tests**: Mock dependencies using Jest (`jest.mock()`) to test business logic in services without connecting to MongoDB.
2.  **Integration Tests**: Run in-memory databases (`mongodb-memory-server`) to verify the repository layer and integration endpoints using Supertest.

### Example TDD Setup: Testing Purchase Route
```javascript
// Test Scenario written before implementation (Red Phase)
describe('POST /api/vehicles/:id/purchase', () => {
  it('should decrease stock and create a transaction history item', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${testVehicle._id}/purchase`)
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ quantity: 1 });
      
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    
    // Verify changes persisted
    const updatedVehicle = await Vehicle.findById(testVehicle._id);
    expect(updatedVehicle.quantity).toBe(testVehicle.quantity - 1);
  });
});
```

---

## 16. Git Branching Strategy

A streamlined GitHub Flow branching model is adopted to enforce testing and quality control before code is merged:

```
[main] ──────────────────────────────────────────────────────── (Deployable Production)
  │
  ├── [feature/user-auth-service] ─────── [PR Review & CI Tests] ──┐ (Merged)
  │     └─ Commit (Red: fail test) -> Commit (Green: pass)          │
  │                                                                 ▼
  └─────────────────────────────────────────────────────────────────
```

*   **Branch Naming Conventions**:
    *   `feature/<name>` (e.g. `feature/jwt-auth-backend`)
    *   `bugfix/<name>` (e.g. `bugfix/stock-race-condition`)
    *   `hotfix/<name>` (e.g. `hotfix/token-expiration-crash`)
*   **Quality Gates**: Direct branch push to `main` is disabled. All modifications must be submitted via a Pull Request (PR) and require:
    1.  Successful execution of linting, formatting, and unit/integration tests in CI.
    2.  At least one peer code review approval.

---

## 17. Git Commit Strategy

The project adopts the **Conventional Commits** specification to ensure automated change-logs can be compiled and commits remain semantic:

### Structure:
```
<type>(<scope>): <short summary>

[optional body description]
```

### Types:
*   `feat`: A new feature introduction (e.g., `feat(auth): add register service endpoint`).
*   `fix`: A bug resolution commit (e.g., `fix(inventory): prevent negative numbers inside purchase input`).
*   `test`: Introducing missing tests or fixing existing tests (e.g., `test(vehicle): write test for dashboard filtering`).
*   `refactor`: Code change that neither fixes a bug nor adds a feature (e.g., `refactor(db): implement clean repository class`).
*   `docs`: Documentation changes only (e.g., `docs(api): document vehicle creation payload schema`).

---

## 18. Deployment Strategy

The deployment architecture is optimized for cloud environments, separating frontend static files from the backend runtime.

```mermaid
graph TD
    subgraph CI / CD Pipeline
        GitPush[Developers Push to GitHub] --> GithubActions[GitHub Actions Runner]
        GithubActions -->|Run Linters| Linter[ESLint & Prettier]
        GithubActions -->|Run Test Suites| Testing[Jest & Supertest]
        GithubActions -->|Build Client Artifacts| BuildStage[Webpack / Vite Build]
    end
    
    subgraph Cloud Infrastructure
        BuildStage -->|Deploy Static Web Assets| S3[Static Cloud Hosting Vercel/Netlify/S3]
        GithubActions -->|Push Docker Image| Registry[Docker Container Registry]
        Registry -->|Pull & Deploy| AppServer[Render/Fly.io/AWS ECS API Server]
        AppServer <--> DBCloud[(MongoDB Atlas Cloud Database)]
    end
```

### Deployment Workflow:
1.  **Frontend**: Static files built during CI compilation step and deployed to a Global Content Delivery Network (Vercel, Netlify, or AWS S3 + CloudFront).
2.  **Backend**: Containerized using a multi-stage Docker configuration (Node base image -> clean dev dependencies -> production runtime container). Placed on hosting clusters like Render, Fly.io, or AWS ECS with auto-scaling rules.
3.  **Database**: Deployed on MongoDB Atlas with automated backups, cluster monitoring alerts, and replica configurations.
