# Software Development Workflow & Standards: Car Dealership Inventory System

This document outlines the professional engineering guidelines, coding standards, test-driven development (TDD) workflow, branching models, and deployment protocols for the project.

---

## 1. Project Folder Structure

The project is structured as a decoupled monorepo, separating concerns between frontend static pages and backend API logic:

```
car-dealership-inventory/
├── backend/            # Express Backend Workspace
├── frontend/           # React + Vite Frontend Workspace
├── .github/
│   └── workflows/      # CI/CD GitHub Action Configurations
├── .gitignore          # Root-level ignore mapping
├── README.md           # Product Overview
└── PROMPTS.md          # AI Prompt Audit Trail
```

---

## 2. Backend Folder Structure

```
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── constants/
│   ├── errors/
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── auth/
│   ├── vehicles/
│   ├── inventory/
│   ├── helpers/
│   └── setup.js
│
├── package.json
├── jest.config.js
└── .env.example
```

---

## 3. Frontend Folder Structure

```
frontend/
│
├── src/
│
├── assets/
├── components/
│
│   ├── common/
│   ├── layout/
│   ├── forms/
│   ├── vehicle/
│
├── pages/
│
├── hooks/
│
├── services/
│
├── context/
│
├── routes/
│
├── utils/
│
├── constants/
│
├── styles/
│
├── App.jsx
└── main.jsx
```

---

## 4. Naming Conventions

Consistency in directories, files, variables, and properties is strictly enforced:

### Directories & Files
*   **Directories**: Always lowercase, singular or plural matching usage (`controllers`, `services`, `components`).
*   **Backend Source Files**:
    *   Models, Repositories, Services: PascalCase (e.g., `User.js`, `UserRepository.js`, `AuthService.js`).
    *   Controllers, Routes, Middleware, Utils: camelCase (e.g., `authController.js`, `authRoutes.js`, `authMiddleware.js`, `errorHandler.js`).
*   **Frontend Source Files**:
    *   Components, Pages, Layouts: PascalCase (e.g., `LoginForm.jsx`, `AdminPage.jsx`, `AuthLayout.jsx`).
    *   Hooks, Services, Utilities: camelCase (e.g., `useVehicles.js`, `vehicleService.js`, `currencyFormatter.js`).

### Variables & Functions
*   **Variables, Objects, Methods**: camelCase (e.g., `userId`, `getVehicleById`, `isAvailable`).
*   **Constants**: UPPER_SNAKE_CASE (e.g., `JWT_SECRET_KEY`, `PASSWORD_SALT_ROUNDS`).
*   **Database Primary Keys**: Stored in standard MongoDB formats (`_id`).

---

## 5. Coding Standards

JavaScript coding standards enforce readability, security, and SOLID clean structures:

1.  **Strict Variable Declarations**: Always use `const` for immutable variables. Use `let` only for values that change. Never use `var`.
2.  **Modular Function Structures**: Apply the **Single Responsibility Principle**. Functions should perform one operation and rarely exceed 25 lines of executable block.
3.  **Modern ECMAScript**: Prefer arrow functions, array destructuring, template literals, and async/await over raw callbacks or unresolved Promise chains.
4.  **Formatting Rules**:
    *   Semi-colons: Enabled (`true`).
    *   Tab-width: 2 spaces.
    *   Quotes: Single quotes for JavaScript, double quotes for JSX/HTML.
    *   Trailing Commas: Enabled (`es5`).

---

## 6. Test Driven Development (TDD) Workflow

Features are developed using the Red $\rightarrow$ Green $\rightarrow$ Refactor cycle. No implementation code is written before a corresponding test exists.

```mermaid
graph TD
    A[Requirement Defined] --> B[Write Failing Test RED]
    B --> C[Execute Test: Fails as expected?]
    C -->|No: Fix Test Setup| B
    C -->|Yes| D[Write Minimal Pass Code GREEN]
    D --> E[Execute Test: Passes?]
    E -->|No: Fix Code| D
    E -->|Yes| F[Refactor Code REFACTOR]
    F --> G[Execute All Tests: Still passing?]
    G -->|No: Fix Code| F
    G -->|Yes| H[Feature Complete]
```

1.  **RED Phase**: Write an integration/unit test asserting the expected output. Executing the test must fail with an assertion error (e.g. `expected 201 but got 404`).
2.  **GREEN Phase**: Write the minimum code path required to make the test pass. Do not write extra features, optimize performance, or clean the architecture yet.
3.  **REFACTOR Phase**: Clean up the logic, remove code duplication, optimize queries, and format the files. Run tests continuously to ensure refactoring does not break functionality.

---

## 7. Git Workflow

We'll use a single main branch for this assessment unless you want to simulate feature branches.

Commit after every meaningful step.

### Example Commit Chain:
*   `docs: add project planning`
*   `chore: initialize backend`
*   `chore: initialize frontend`
*   `test: add registration tests`
*   `feat: implement registration`
*   `refactor: simplify auth service`
*   `test: add login tests`
*   `feat: implement login`
*   `refactor: improve jwt middleware`

---

## 8. Git Commit Convention

All commits must follow the **Conventional Commits** specification. We'll use the following types:
*   `feat`: A new feature introduction
*   `fix`: A bug fix
*   `test`: Adding missing tests or correcting existing tests
*   `docs`: Documentation only changes
*   `refactor`: A code change that neither fixes a bug nor adds a feature
*   `style`: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
*   `perf`: A code change that improves performance
*   `chore`: Changes to the build process or auxiliary tools and libraries such as documentation generation
*   `ci`: Changes to CI configuration files and scripts
*   `build`: Changes that affect the build system or external dependencies

---

## 9. Branch Strategy

We will use a single branch model:
*   **Default Branch**: `main` is used for all steps.
*   **Simulated Feature Branches**: If simulated branches are preferred, use `feature/<ticket-id>-<description>` to work in isolation and merge directly into `main`.

---

## 10. Testing Folder Organization

Tests are isolated from production sources to prevent compiler overhead during builds:

*   **Backend Tests**: Organized by domain in subfolders (`backend/tests/auth/`, `backend/tests/vehicles/`, `backend/tests/inventory/`). Mocks and shared fixtures are placed in `backend/tests/helpers/` and setup configurations are in `backend/tests/setup.js`.
*   **Frontend Component Tests**: Co-located with their target React components in a `__tests__` directory (e.g., `src/components/common/__tests__/Button.test.jsx`).

---

## 11. Test Naming Convention

Test files and internal description blocks must follow clean, self-documenting syntax:

### File Names:
*   Backend: `<targetName>.<testType>.test.js` (e.g. `authService.unit.test.js`, `vehicles.integration.test.js`).
*   Frontend: `<ComponentName>.test.jsx` (e.g. `Navbar.test.jsx`).

### Assertions (BDD Syntax):
Use `describe` and `it`/`test` blocks to detail preconditions, inputs, and expectations:
```javascript
describe('VehicleRepository', () => {
  describe('updateQuantity', () => {
    it('should decrement stock successfully when sufficient inventory is available', async () => {
      // Test setup & assertions
    });
  });
});
```

---

## 12. Definition of Done (DoD)

A task is complete only if:
*   Feature implemented
*   Tests written
*   Tests passing
*   Validation added
*   Error handling added
*   Documentation updated (if needed)
*   PROMPTS.md updated
*   README updated (if applicable)
*   Lint passes
*   Commit created

---

## 13. Pull Request Checklist

Authors must verify the following items before submitting a PR for review:

- [ ] Code branch is rebased on and up to date with the target branch (`main`).
- [ ] ESLint checks run locally and report no warnings or errors.
- [ ] All local test suites pass successfully.
- [ ] Added unit and integration tests covering the new changes.
- [ ] The PR description details the changes made and lists any related tickets or design decisions.
- [ ] Verified security considerations (e.g., inputs validated, authorization verified).

---

## 14. Code Review Checklist

Reviewers must evaluate code against the following standards during reviews:

### SOLID & Clean Architecture
- [ ] Do classes and functions have a single responsibility?
- [ ] Are Express controllers free of direct database calls and business logic?
- [ ] Are services decoupled from transport layers (no Express `req`/`res` objects)?
- [ ] Are all database operations encapsulated in the Repository layer?

### Security & Performance
- [ ] Is input validation applied at the route layer?
- [ ] Are queries optimized using index definitions?
- [ ] Are database transactions used for atomic operations like purchases?
- [ ] Are sensitive variables (passwords, tokens) kept out of logs and client responses?

---

## 15. Logging Standards

Consistent, structured logging helps monitor production environments:

*   **Structured Logs**: Log entries must be output as JSON strings for log aggregators.
*   **Logging Levels**:
    *   `error`: System failures, database connection errors, unhandled exceptions.
    *   `warn`: Validation rejections, authorization blocks, failed authentication attempts.
    *   `info`: Application startup, configuration changes, completion of background tasks.
    *   `debug`: Development-only telemetry (e.g., query execution stats).
*   **Sanitization**: Middleware must strip sensitive fields (e.g., `password`, `token`, `authorization`) before logs are printed.

---

## 16. Error Handling Standards

A centralized error handler captures and processes exceptions:

```
Exceptions ──> [AppError Class] ──> [Global Error Middleware] ──> Log to Winston ──> Format standard JSON response
```

*   **Operational Errors**: Use the `AppError` class to handle expected operational issues (e.g., `404 Not Found`, `400 Bad Request`). These return user-friendly messages.
*   **Unexpected Exceptions**: Uncaught errors (e.g., DB connection failures) are logged to the console/logger with stack trace details. A generic `500 Internal Server Error` message is returned to the client to hide system details.

---

## 17. Environment Variable Strategy

*   **Zero Credentials Commits**: Local `.env` files are ignored in `.gitignore`. Only `.env.example` templates are committed.
*   **Launch Verifications**: A config loader validation step runs at application startup (`src/config/env.js`). It checks environment values against a schema and halts startup with a descriptive error if variables are missing or invalid:
    ```javascript
    // Configuration check schema
    const envSchema = Joi.object({
      PORT: Joi.number().default(5000),
      MONGODB_URI: Joi.string().required(),
      JWT_SECRET: Joi.string().min(32).required()
    }).unknown().required();
    ```

---

## 18. Security Checklist

- [ ] All inputs are sanitized and validated using schemas (e.g., Joi).
- [ ] Route parameters (like Mongo ObjectIDs) are validated before query execution to prevent NoSQL injection.
- [ ] CORS rules are configured to only allow requests from approved client domains.
- [ ] APIs use secure headers (e.g., Helmet).
- [ ] Sensitive passwords are hashed using bcrypt with at least 12 rounds.
- [ ] Auth endpoints enforce rate limiting to mitigate brute-force attempts.
- [ ] JWT tokens have expiration times set (e.g., 15 minutes).

---

## 19. Performance Checklist

- [ ] Commonly filtered fields (like `make`, `model`, `category`, `price`) have database indexes defined.
- [ ] Query results use pagination with limit and page parameters.
- [ ] Production database queries use projection (e.g., `.select('-passwordHash')`) to retrieve only required fields.
- [ ] Long-running operations (like background syncs) are managed asynchronously outside the request-response cycle.
- [ ] HTTP responses use Gzip/Brotli compression configurations.

---

## 20. End-to-End Feature Lifecycle Workflow

This flowchart maps the process from initial feature request to production deployment:

```mermaid
sequenceDiagram
    autonumber
    actor PM as Product Manager / Lead
    actor Dev as Developer
    actor CI as CI Pipeline
    actor QA as QA / Reviewer
    actor Prod as Production

    PM->>Dev: Assign Feature Request (Ticket)
    Note over Dev: Planning & Design
    Dev->>Dev: Write Architecture/Interface specs
    Note over Dev: Test-Driven Development (TDD)
    Dev->>Dev: Write failing integration tests (RED)
    Dev->>Dev: Implement minimal pass logic (GREEN)
    Dev->>Dev: Clean, format, and optimize code (REFACTOR)
    Note over Dev: Push & PR Submission
    Dev->>CI: Push branch & Open Pull Request
    CI->>CI: Run ESLint, Prettier, Jest tests
    QA->>Dev: Review code & approve changes
    QA->>CI: Merge PR to main branch
    CI->>Prod: Deploy frontend assets (CDN) & backend container (Cloud)
```

1.  **Planning & Design**: Refine requirements and map out schema shifts or endpoint changes.
2.  **TDD Iteration**: Follow the Red-Green-Refactor cycle locally.
3.  **Submission**: Push the code to a feature branch and open a PR.
4.  **Continuous Integration**: Automated tests run on the CI server.
5.  **Review**: A peer reviews and approves the PR.
6.  **Merge**: The PR is merged into `main`.
7.  **Deployment**: The CI/CD pipeline deploys the application to staging and production environments.
