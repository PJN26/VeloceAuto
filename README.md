# Car Dealership Inventory System

A production-ready, full-stack Car Dealership Inventory System built using the MERN stack following Test-Driven Development (TDD), SOLID principles, Clean Architecture, and RESTful API design.

Live deployed URL --> https://veloce-auto.vercel.app/

> [!IMPORTANT]
> **Default Demo Credentials:**
> - **Admin Account:** `admin@example.com` / `admin123`
> - **Customer (User) Account:** `customer@example.com` / `customer123`
> 
> *Tip: You can use the quick **Admin Demo** and **User Demo** buttons on the login page to automatically fill in these credentials and log in instantly.*

---

## 1. Project Overview

This application manages a vehicle catalog and user roles, facilitating vehicle searches, stock management, and purchases:
*   **Authentication & Role-Based Access Control**: Secure login/registration with JWT separating Admin and Customer privileges.
*   **Vehicle Catalog Management**: Full CRUD operations for Admins, and robust search and filter capabilities for all authenticated users.
*   **Inventory Control**: Transacted purchase operations that decrement stock, and restocking utilities for Admins.

---

## 2. Tech Stack

### Backend
*   **Runtime**: Node.js
*   **Web Framework**: Express.js
*   **Database**: MongoDB with Mongoose ODM
*   **Security & Auth**: JWT (jsonwebtoken), bcrypt, Helmet, CORS
*   **Request Validation**: Joi
*   **Testing**: Jest, Supertest, mongodb-memory-server

### Frontend
*   **Build Tool**: Vite
*   **Library**: React
*   **Styling**: Tailwind CSS v4
*   **Routing**: React Router DOM
*   **Data Fetching**: Axios & TanStack React Query
*   **Form Management & Validation**: React Hook Form & Zod
*   **Feedback**: React Hot Toast

---

## 3. Folder Structure

```
car-dealership-inventory/
├── backend/
│   ├── src/
│   │   ├── config/         # System & database configs
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Auth, logs, validation adapters
│   │   ├── models/         # Mongoose schemas
│   │   ├── repositories/   # Data access logic
│   │   ├── routes/         # Express router endpoints
│   │   ├── services/       # Domain business logic
│   │   ├── validators/     # Input schema validations
│   │   ├── utils/          # Helpers & standard objects
│   │   ├── constants/      # App constants
│   │   ├── errors/         # Custom AppError classes
│   │   ├── app.js          # Express app settings
│   │   └── server.js       # Express server launch
│   ├── tests/
│   │   ├── auth/           # Authentication tests
│   │   ├── vehicles/       # Catalog search/CRUD tests
│   │   ├── inventory/      # Stock control tests
│   │   ├── helpers/        # Testing helper utilities
│   │   └── setup.js        # Global Jest setup
│   ├── package.json
│   ├── jest.config.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── assets/         # Images, fonts, media
│   │   ├── components/     # UI presentation blocks (common, forms, vehicle, layout)
│   │   ├── pages/          # Rendered route page screens
│   │   ├── hooks/          # React custom hooks
│   │   ├── services/       # Axios API client functions
│   │   ├── context/        # React global state providers (Auth)
│   │   ├── routes/         # Router declarations & guards
│   │   ├── utils/          # Formatting/validation helpers
│   │   ├── constants/      # App constant references
│   │   ├── styles/         # CSS styles (global.css with tailwind)
│   │   ├── App.jsx         # App router setup
│   │   └── main.jsx        # DOM hook
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
├── .gitignore              # Monorepo git ignores
├── .editorconfig           # Code spacing definitions
└── README.md
```

---

## 4. Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm (v9+)
*   MongoDB (local instance or MongoDB Atlas URI)

### Backend Initialization
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Copy the environment template and set your configuration variables:
    ```bash
    cp .env.example .env
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Run the backend server in development mode:
    ```bash
    npm run dev
    ```

### Frontend Initialization
1.  Navigate to the frontend directory:
    ```bash
    cd ../frontend
    ```
2.  Copy the environment template:
    ```bash
    cp .env.example .env
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Run the Vite development server:
    ```bash
    npm run dev
    ```

### Database Seeding Steps
To populate the database with a default administrator account and sample luxury vehicles, run the following commands inside the `backend` directory:

1. Seed the default admin user:
   ```bash
   npm run seed:admin
   ```
2. Seed the sample vehicle catalog:
   ```bash
   npm run seed:vehicles
   ```

### Default Demo Credentials & Quick Login
Once the database has been seeded, you can sign in with either of the following default test accounts:
- **Admin Role:**
  - **Email:** `admin@example.com`
  - **Password:** `admin123`
- **Customer (User) Role:**
  - **Email:** `customer@example.com`
  - **Password:** `customer123`

*Tip: Quick-login **Admin Demo** and **User Demo** buttons have been integrated directly onto the login screen to autofill these credentials automatically.*

---

## 5. Development Process

This project strictly adheres to **Test-Driven Development (TDD)** and clean engineering cycles:

### TDD Lifecycle:
1.  **Red**: Write unit or integration tests mapping the inputs, status expectations, and output payloads before writing logic. Run test suite to verify failure.
2.  **Green**: Write the minimal code required in the repository/service/controller to get the test to pass successfully.
3.  **Refactor**: Clean, format, and optimize logic, verifying tests remain fully passing.

### Git Commits:
All commits follow the **Conventional Commits** specification:
*   `feat: ...` for new features
*   `fix: ...` for bug fixes
*   `test: ...` for adding/updating tests
*   `docs: ...` for documentation changes
*   `refactor: ...` for structural edits without features
*   `chore: ...` for package/config setups

---

## 6. Backend Testing Stack

The backend test suite is configured with a robust local isolation model:
*   **Jest**: Test orchestrator and assertion provider.
*   **Supertest**: Handles routing agent simulator queries without binding the Express application to a real network port.
*   **mongodb-memory-server**: Automates spinning up a sandboxed, in-memory MongoDB daemon locally. Mongoose connects to this temporary database instance, ensuring data changes do not leak between test cases.

---

## 7. Registration API Specification

### Endpoint: `POST /api/auth/register`
*   **Purpose**: Creates a guest user account as a customer.
*   **Auth Required**: No (Public)
*   **Request Body**:
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "password": "Password123!"
    }
    ```
*   **Success Response** (HTTP `201 Created`):
    ```json
    {
      "success": true,
      "message": "User registered successfully",
      "data": {
        "user": {
          "id": "60d000000000000000000001",
          "name": "John Doe",
          "email": "john@example.com",
          "role": "customer"
        }
      }
    }
    ```

### Validation Rules:
*   `name`: Required, non-empty string.
*   `email`: Required, valid email format, unique in database.
*   `password`: Required, minimum 8 characters in length.

### How to Run Registration Tests:
Execute the following command inside the `backend` directory to run only the registration integration suite:
```bash
npm run test -- tests/auth/register.test.js
```

---

## 8. User Model Specification

The system persists user details and access control parameters inside the `users` collection:
*   **name**: String, required, trimmed.
*   **email**: String, required, lowercase, trimmed, unique index enforced.
*   **password**: String, required, stored as a secure bcrypt hash string.
*   **role**: String, enum values `['admin', 'customer']`, default `'customer'`.
*   **timestamps**: Auto-populates Mongoose `createdAt` and `updatedAt` fields.

---

## 9. Authentication APIs & JWT Flow

### Endpoint Catalog
| Method | Endpoint | Auth Required | Access Level | Description |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | No | Public | Registers a new user. Default role: `customer`. |
| `POST` | `/api/auth/login` | No | Public | Authenticates credentials and returns a JWT. |
| `GET` | `/api/auth/profile` | Yes (Bearer Token) | Customer / Admin | Retrieves the profile payload of the current user. |

### JWT Authentication Flow
1. **Login**: Client submits credentials to `POST /api/auth/login`.
2. **Token Handshake**: Server signs a JWT with user claims (`id`, `email`, `role`) and returns it in the response payload.
3. **Storage**: Client stores the JWT (e.g., in localStorage or cookies).
4. **Subsequent Queries**: Client includes the token in the `Authorization` header as `Bearer <token>` for protected requests.
5. **Decryption**: Middleware `authenticateUser` parses and validates the token signature, attaching the payload contents to `req.user`.

### User Role Access Levels
*   **admin**: Complete catalog read/write, transaction controls, and profile audits.
*   **customer**: Catalog browsing and vehicle purchasing.

### Running Tests:
To run all test suites:
```bash
npm run test
```

---

## 10. Vehicle Management API Specification

### Endpoint Catalog
| Method | Endpoint | Auth Required | Access Level | Description |
|---|---|---|---|---|
| `POST` | `/api/vehicles` | Yes | Admin | Creates a new vehicle in the inventory catalog. |
| `GET` | `/api/vehicles` | Yes | All Roles | Lists vehicles with pagination, sorting, filters, and fuzzy searching. |
| `GET` | `/api/vehicles/:id` | Yes | All Roles | Retrieves detailed specifications of a single vehicle by its ID. |
| `PUT` | `/api/vehicles/:id` | Yes | Admin | Modifies specific details of an existing vehicle catalog profile. |
| `DELETE` | `/api/vehicles/:id` | Yes | Admin Only | Permanently deletes a vehicle profile from the catalog. |

### Validation Rules
*   `make`: Required non-empty string.
*   `model`: Required non-empty string.
*   `year`: Required integer between 1886 and 2100.
*   `vin`: Required unique non-empty string.
*   `price`: Required positive floating-point number.
*   `color`: Required non-empty string.
*   `transmission`: Required non-empty string.
*   `fuelType`: Required non-empty string.
*   `bodyType`: Required non-empty string (Body Style).
*   `mileage`: Optional non-negative integer (defaults to 0).
*   `status`: Optional string enum `['available', 'reserved', 'sold']` (defaults to `'available'`).
*   `images`: Optional array of image URL strings.

### Query Parameters for GET /api/vehicles
*   `make`: Filters by manufacturer (regex case-insensitive).
*   `model`: Filters by model (regex case-insensitive).
*   `status`: Filters by status enum.
*   `year`: Filters by manufacturing year.
*   `minPrice` / `maxPrice`: Restricts list to price range boundaries.
*   `search`: Performs fuzzy, case-insensitive string matching across make, model, and description.
*   `sort` / `order`: Sorts results (e.g. `?sort=price&order=asc`).
*   `page` / `limit`: Pagination parameters.

---

## 11. Vehicle Search API Specification

### Endpoint Catalog
| Method | Endpoint | Auth Required | Access Level | Description |
|---|---|---|---|---|
| `GET` | `/api/vehicles/search` | Yes | All Roles | Searches vehicles catalog with filtering. |

### Supported Query Parameters
*   `make`: Filters by manufacturer (regex case-insensitive, optional).
*   `model`: Filters by model (regex case-insensitive, optional).
*   `category`: Filters by vehicle category (regex case-insensitive, optional).
*   `minPrice`: Restricts list to prices >= minPrice (optional, float >= 0).
*   `maxPrice`: Restricts list to prices <= maxPrice (optional, float >= 0).

### Validation Rules
*   `minPrice`: Must be greater than or equal to 0.
*   `maxPrice`: Must be greater than or equal to 0.
*   `maxPrice`: Must be greater than or equal to `minPrice` (when both are provided).

### Example Requests
*   `GET /api/vehicles/search?make=Toyota`
*   `GET /api/vehicles/search?model=Civic`
*   `GET /api/vehicles/search?category=SUV`
*   `GET /api/vehicles/search?minPrice=15000&maxPrice=25000`
*   `GET /api/vehicles/search?make=Toyota&category=Sedan&minPrice=10000&maxPrice=30000`

---

## 12. Inventory Management API Specification

### Endpoint Catalog
| Method | Endpoint | Auth Required | Access Level | Description |
|---|---|---|---|---|
| `POST` | `/api/vehicles/:id/purchase` | Yes | All Roles | Decreases vehicle stock quantity by exactly 1. |
| `POST` | `/api/vehicles/:id/restock` | Yes | Admin Only | Increases vehicle stock quantity by the supplied amount. |

### Purchase Flow
1. **Request**: Authenticated client makes a `POST` request to `/api/vehicles/:id/purchase`.
2. **ID Validation**: Server validates that `:id` is a valid MongoDB ObjectId format, returning `400 Bad Request` if invalid.
3. **Existence Check**: Server searches for the vehicle. Returns `404 Not Found` if it does not exist.
4. **Stock Check**: If the vehicle's `quantity <= 0`, server rejects the transaction with `409 Conflict` (Message: `"Vehicle is out of stock."`).
5. **Atomic Decrement**: Server atomically decrements the stock quantity by exactly 1 in a single database operation to prevent race conditions.
6. **Response**: Server returns the updated vehicle document with HTTP `200 OK`.

### Restock Flow
1. **Request**: Admin client makes a `POST` request to `/api/vehicles/:id/restock` with a JSON payload specifying the restock `quantity`.
2. **Authorization**: Server ensures only authenticated users with the `admin` role can access this endpoint. Returns `403 Forbidden` for non-admin users.
3. **ID & Payload Validation**: Server validates that `:id` is a valid MongoDB ObjectId, and `quantity` in the request body is present, an integer, and greater than `0`.
4. **Existence Check**: Server searches for the vehicle. Returns `404 Not Found` if it does not exist.
5. **Atomic Increment**: Server atomically increments the stock quantity by the supplied value in a single database operation.
6. **Response**: Server returns the updated vehicle document with HTTP `200 OK`.

### Validation Rules
*   `id`: Must be a valid MongoDB ObjectId.
*   `quantity` (Restock only): Required, must be an integer, and must be strictly greater than 0 (`quantity > 0`).

### Example Requests
*   **Purchase Vehicle**:
    `POST /api/vehicles/60d000000000000000000001/purchase`
*   **Restock Vehicle**:
    `POST /api/vehicles/60d000000000000000000001/restock`
    Payload:
    ```json
    {
      "quantity": 5
    }
    ```

---

## 13. Frontend Setup & Run Instructions

### Initialization
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Create your `.env` configuration file:
   ```bash
   cp .env.example .env
   ```
   Ensure `VITE_API_URL` is set to point to the backend server (default: `http://localhost:5000/api`).
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Build or launch the development server:
   * **Development**: `npm run dev`
   * **Production Build**: `npm run build`
   * **ESLint checks**: `npm run lint`

---

## 14. Frontend Route Structure

The application routing is configured in [App.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/App.jsx) using React Router DOM:
* **`/` (Root)**: Automatically evaluates authentication state. If logged in, redirects to `/dashboard`, else redirects to `/login`.
* **`/login` (Public)**: Interactive glassmorphic sign-in page with validations.
* **`/register` (Public)**: Sign-up form with password matching validation rules.
* **`/dashboard` (Protected)**: Dashboard displaying user profile information (Name, Email, Account ID, and Role permissions). Wrapped in [ProtectedRoute](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/routes/ProtectedRoute.jsx) layout including the responsive [Navbar](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/layout/Navbar.jsx) and [Footer](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/layout/Footer.jsx).

---

## 15. Frontend Authentication & API Layer

### Centralized Axios Client
We configure an API helper instance in [api.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/services/api.js):
1. **Bearer Token Injection**: Intercepts requests to automatically attach `Authorization: Bearer <token>` header if a valid token is found in localStorage.
2. **Session Expiry (401 Interceptor)**: Detects authentication failures, cleans the invalid session, and triggers a window event to log out the user and redirect to `/login`.

### State Management via AuthContext
Defined in [AuthContext.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/context/AuthContext.jsx):
1. **Auto-check**: On page load, if a token is present, verifies with `/api/auth/profile` to retrieve user information.
2. **Global Access Hook**: Exposes login, registration, and logout handlers via the custom hook `useAuth()`.

---

## 16. Vehicle Dashboard Features

The **Vehicle Dashboard** is the main dashboard workspace for authenticated users. It lists the vehicles available in the inventory catalog:
* **Dynamic Grid Layout**: Responsive structure displaying vehicle details: Make, Model, Category, Price, and Quantity.
* **Loading State**: An animated shimmer skeleton grid plays during initial loading states or search transitions.
* **Empty State View**: Displays a clean panel when search inputs result in zero matches.
* **Error State View**: An overlay panel displays if network or connection failures block API requests, offering a quick "Try Again" trigger.

---

## 17. Search & Filtering System

The dashboard supports live filtering of the vehicle inventory list using the backend `/api/vehicles/search` endpoint:
* **Debounced Inputs**: Key typing triggers a 400ms local timeout debounce to avoid spamming backend request listeners.
* **Filter Fields**: Supports filtering by `make`, `model`, `category`, and price bounds (`minPrice`, `maxPrice`).
* **Validation Guards**: Prevents making server queries with invalid parameters (e.g. `minPrice > maxPrice` or negative values) and displays error indicators under fields locally.

---

## 18. Vehicle Purchase Workflow

Allows customers and admins to purchase cars from the catalog:
1. **Purchase Trigger**: Clicking the "Purchase" button on a [VehicleCard](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/vehicle/VehicleCard.jsx) initiates a transaction request `POST /api/vehicles/:id/purchase`.
2. **Interactive States**: The button changes to a disabled spinner to prevent double submissions.
3. **Local State Sync**: On successful API completion, a success toast alert triggers and the inventory count decrements locally in real-time.
4. **Button Lock**: The "Purchase" button automatically locks and shows "Sold Out" when a vehicle's `quantity === 0`.

---

## 19. Admin Vehicle Management Panel

The **Admin Control Center** (available at `/admin`) provides full administrative command over the car dealership inventory catalog:
* **Interactive Data Table**: Lists all catalog items with their specifications, quantities, prices, unique VIN numbers, and status indicators.
* **Add Vehicle**: Opens an entry form modal to add a new car to the database.
* **Edit Vehicle**: Pre-populates the shared form modal to modify catalog specifications of existing vehicles.
* **Delete Vehicle**: Requests custom window validation confirmation before dispatching deletion commands.
* **Restock Vehicle**: Offers positive-integer restock counts to increment stock levels.

---

## 20. Role-Based Route Protection

Access controls are enforced on both the routing table and layout views:
1. **Route Guards**: [ProtectedRoute.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/routes/ProtectedRoute.jsx) checks the authenticated user's role parameters against the route's `allowedRoles` array.
2. **Access Denied Screen**: Non-admin users attempting to load `/admin` directly will see an overlay warning screen advising they lack privileges, with a link to navigate back to `/dashboard`.
3. **Responsive Navbar**: The [Navbar](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/layout/Navbar.jsx) displays an "Admin Panel" link next to the logo *only* when the authenticated user's role is `admin`.

---

## 21. Admin CRUD & Restock Workflow

* **Create**: `POST /api/vehicles` (Request: all specifications, Response: created vehicle profile).
* **Update**: `PUT /api/vehicles/:id` (Request: modified fields, Response: updated vehicle profile).
* **Delete**: `DELETE /api/vehicles/:id` (Response: success confirmation). Wipes listing from active table layout on confirmation.
* **Restock**: `POST /api/vehicles/:id/restock` (Request: `{ quantity }`, Response: updated vehicle profile). Increment stock values dynamically.

---

## 22. Vehicle Image Upload System (Multer & Cloudinary)

This system implements vehicle image upload capabilities utilizing Multer for file extraction and Cloudinary for cloud hosting storage.

### Cloudinary Configuration & Setup
1. Create a Cloudinary account.
2. Retrieve your **Cloud Name**, **API Key**, and **API Secret** from the Cloudinary Console Dashboard.
3. Configure the environment variables in `backend/.env` (see the section below).

### Environment Variables
Configure the following variables in the `backend/.env` file:
```env
# Cloudinary Keys
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### Image Upload Workflow
1. **Frontend Request**: The admin clicks the upload input in [VehicleForm.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/forms/VehicleForm.jsx) and selects a file (`.jpg`, `.jpeg`, `.png`, `.webp`).
2. **Client-Side Validation**: Checks file type and size (< 5 MB) before sending.
3. **Form Packaging**: [AdminDashboard.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/pages/AdminDashboard.jsx) creates a `FormData` object containing text fields and the image file, making the API call with `multipart/form-data` headers.
4. **Backend Processing**: 
   - Multer middleware parses the incoming request in memory.
   - Joi validation validates the request body.
   - The file buffer is streamed to Cloudinary using `cloudinary.uploader.upload_stream`.
   - The resulting secure url is saved in MongoDB under the `image` field.

---

## 23. App Screenshots (Placeholders)

Below are the mock placements/preview frames for the key layouts of the Car Dealership Inventory System:

*   **Login & Registration Interface**:
    ```text
    +-------------------------------------------------------+
    |                     Login Portal                      |
    |      [ Email Input ]                                  |
    |      [ Password Input ]                               |
    |      [ LOGIN BUTTON (indigo gradient) ]               |
    +-------------------------------------------------------+
    ```
*   **Customer Vehicle Catalog**:
    ```text
    +-------------------------------------------------------+
    |  Vehicle Catalog                      [Filter Make]   |
    |                                                       |
    |  +--------------------+    +--------------------+     |
    |  | [Image Preview]    |    | [Image Preview]    |     |
    |  | Toyota Corolla     |    | Honda Civic        |     |
    |  | $25,000  [Purchase]|    | $22,000 [Sold Out] |     |
    |  +--------------------+    +--------------------+     |
    +-------------------------------------------------------+
    ```

---

## 24. My AI Usage

### AI Tools Utilized
During the engineering lifecycle of this project, a combination of AI coding companions was leveraged:
- **Gemini (Advanced Code Generation & Refinement)**: Served as the primary pair-programmer for architectural design, complex state management logic, Framer Motion animations optimization, React component scaffolding, and routing configuration.
- **ChatGPT**: Used for initial technical design documentation, RESTful API contract specifications, and brainstorming validation rule schemas.

### How AI Was Used (Prompt History Summary)
As documented in the detailed prompt history ([PROMPTS.md](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/PROMPTS.md)):
1. **Architecture & Specification (Phase 0)**: I used Gemini and ChatGPT to brainstorm the MongoDB data schemas, collection validation rules, and the REST API contracts. This helped construct a SOLID-compliant, clean controller-service-repository structure.
2. **TDD Infrastructure (Phase 1-2)**: I asked Copilot and Gemini to help configure Jest, Supertest, and a temporary `mongodb-memory-server` setup to establish isolated backend testing.
3. **Co-Authoring Red-Green Tests (Phase 3-5)**: Following strict TDD guidelines, I utilized Gemini to generate Red testing frameworks for authentication registration/login payloads, vehicle inventory search queries, and atomic concurrency purchases. Once Red tests were run, Gemini helped generate compliant controllers, services, and repository layers to make the tests Green.
4. **Scaffolding Frontend & UI Styling (Phase 6-13)**: I used Gemini to build the glassmorphism visual styling systems under Tailwind CSS v4, creating sticky headers, footers, and modal triggers.
5. **Polishing Animations & Routes (Phase 13A)**: I asked Gemini to identify conflicts between Framer Motion's `whileHover` spring transformations and Tailwind's browser-level `transition-all` class. The resulting fix separated entrance animations into nested wrappers and snappier spring presets. I also had Gemini generate a responsive, role-authorized `/profile` page.

### Reflection
The collaboration with AI significantly elevated my engineering speed and codebase quality:
- **Test-Driven Discipline**: Co-authoring Supertest schemas with AI made TDD extremely natural, ensuring that validation rules and database states were fully covered before the logic was written.
- **Aesthetic Excellence**: Expressing complex CSS requirements (like glassmorphism, responsive sticky headers, and smooth springs) was simplified by AI translating descriptive prompts into modular theme configurations.
- **Architectural Guardrails**: Pair-programming with a model configured as a "Senior Technical Lead" helped me enforce SOLID separation of concerns, ensuring controllers remained lightweight and repositories held all data access.

---

## 25. Final Application In Action (Screenshots)

### Landing Page & Features
![Landing Page Hero](./images/landing_page_1.png)

### Luxury Dynamic Catalog Index (Dark Mode)
![User Dashboard](./images/user_dashboard.png)

### Responsive Admin Control Center
![Admin Dashboard](./images/admin_dashboard.png)

### User Account Profile & Role Permissions
![Account Profile Page](./images/admin_profile_page.png)

### Light Mode Visualization Theme
![Light Mode Catalog](./images/light_mode.png)

---

## 26. Future Improvements

To prepare the catalog application for high volume scale, we suggest:
1.  **Distributed Transactions**: Implementing an Outbox or Saga pattern for inventory count updates and purchases.
2.  **Redis Cache Integration**: Caching results of frequently queryable endpoints (e.g. `/api/vehicles/search` and GET `/api/vehicles`) to reduce MongoDB pipeline execution overhead.
3.  **Image Optimization Pipeline**: Performing automated compression, cropping, and formatting transformations via Cloudinary transformations before serving to clients.
4.  **Advanced Auditing Logs**: Tracking vehicle specification change logs and admin restock transactions in dedicated log databases.

---

## 27. Premium Brand Theme & Layout System (Sprint 13A)

A premium UI overhaul has been implemented using **Tailwind CSS v4** and **Framer Motion**, matching a luxury automotive brand identity.

### Visual Aesthetic & Palette
- **Primary Accent**: Deep Racing Red (`#DC2626`)
- **Background Layer**: Slate Dark Blue (`#0B0F19`)
- **Surface Layer**: Elevated Dark Slate (`#131A24`)
- **Card Panels**: Contrast Slate (`#1A2332`)
- **Borders & Dividers**: Solid Muted Slate (`#2B3648`)
- **Typography**: Poppins (headings) and Inter (body content)

### Redesigned Layout Elements
1. **Sticky Header Navbar**: Translucent transparent header that transitions to a blurred backdrop with shadows on scroll.
2. **Dynamic Hero Banner**: Interactive automotive landing graphic with overlay typography, animated call-to-actions, and scroll-to-catalog transitions.
3. **Structured Footer**: A comprehensive four-column brand index showing corporate details, support hour tables, and legal/privacy routes.
4. **Framer Motion Transitions**: Smooth entry fade-ins and scale animations applied on page layouts and vehicle catalogs.

---

## 28. Feature Expansion 1: Dealership Foundation (Sprint 14)

This sprint expands the VeloceAuto backend architecture to support multiple dealership locations, serving as the basis for future nearby vehicle recommendation logic.

### Database Relationship
A new one-to-many relationship links `Dealership` and `Vehicle` models.
- **Dealership Model**: Stores metadata including `name`, `address`, `city`, `state`, `country`, `phone`, optional `email`, `latitude`, and `longitude`.
- **Vehicle Model**: Features an optional `dealership` field referencing the `Dealership` collection.

```text
+--------------+               +---------------+
|  Dealership  | 1 --------- * |    Vehicle    |
+--------------+               +---------------+
| _id          |               | _id           |
| name         |               | make          |
| address      |               | model         |
| city         |               | year          |
| state        |               | price         |
| country      |               | quantity      |
| phone        |               | dealership    | (Optional ObjectId ref)
| email        |               +---------------+
| latitude     |
| longitude    |
+--------------+
```

### Architecture Changes
Following Clean Architecture and SOLID design patterns:
1. **Model Layer**: `backend/src/models/Dealership.js` maps the MongoDB collection.
2. **Validator Layer**: `backend/src/validators/dealershipValidators.js` uses Joi to validate dealership attributes (ensuring latitude is inside `[-90, 90]` and longitude is inside `[-180, 180]`).
3. **Repository Layer**: `backend/src/repositories/DealershipRepository.js` abstracts direct database queries.
4. **Service Layer**: `backend/src/services/DealershipService.js` handles business coordination and schema validation validation.
5. **Relationship Hooking**: `vehicleValidators.js` validates optional dealership fields, and `VehicleRepository.js` populates the dealership reference in query operations.

---

## 29. Feature Expansion 1: Nearby Recommendation API (Sprint 15)

To handle out-of-stock scenarios gracefully, Sprint 15 introduces a Nearby Recommendation Engine. When a customer attempts to purchase a vehicle that is currently sold out, the API calculates alternative suggestions at nearby dealership showrooms.

### API Specification
#### Endpoint: `GET /api/vehicles/:id/nearby`
- **Purpose**: Retrieves same and similar vehicle recommendations at alternate dealership sites, sorted by geographic distance ascending.
- **Auth Required**: Yes (Bearer Token)
- **Response Format**:
```json
{
  "success": true,
  "message": "Recommendations retrieved successfully",
  "data": {
    "sameCars": [
      {
        "vehicle": { ... },
        "dealership": { ... },
        "distance": 11.23
      }
    ],
    "similarCars": [
      {
        "vehicle": { ... },
        "dealership": { ... },
        "distance": 58.45
      }
    ]
  }
}
```

### Recommendation Rules
1. **Target Evaluation**: If the requested vehicle is in stock (`quantity > 0`), the engine immediately returns empty lists without performing database calculations.
2. **Same Cars**: Same make, same model, different dealership, and `quantity > 0`.
3. **Similar Cars**: Same category (e.g. SUV, Sedan), different dealership, `quantity > 0`, price within `±20%` of the target vehicle's price, and excluding vehicles already recommended in `sameCars`.
4. **Geographic Proximity Sorting**: Proximity sorting uses the **Haversine Formula** to compute the great-circle distance (in kilometers) between dealership latitude and longitude coordinates. Alternatives are sorted from closest to farthest.

---

## 30. Feature Expansion 1: Nearby Dealership Experience (Sprint 16)

Sprint 16 integrates the nearby dealership recommendations directly into the client user experience. If a vehicle is sold out (`quantity === 0`), shoppers are presented with nearby options to prevent dead ends in the purchasing funnel.

### UI Integration & Components
1. **Details Modal Overlay** (`VehicleDetailsModal.jsx`): Shows comprehensive specs sheet (transmission, VIN, mileage, fuel type, etc.) and embeds the `NearbyRecommendations` sub-view.
2. **Nearby Recommendations View** (`NearbyRecommendations.jsx`):
   - Only initiates queries when the viewed car has `quantity === 0`.
   - Organizes suggestions into two distinct sections: **Same Vehicle Available Nearby** and **Similar Vehicles You May Like**.
   - **Loading State**: Displays placeholder loading card skeletons to prevent content shifting.
   - **Empty State**: Renders a friendly illustration panel and message if no nearby options are returned.
   - **Error State**: Gracefully displays a fallback message in case of fetch issues without affecting page stability.
   - **Theme & Styles**: Supports responsive grids and automatic Dark/Light mode theme syncing using CSS design variables.

---

## 31. Feature Expansion 1: Automatic Dealership Assignment (Sprint 17)

Sprint 17 enhances database integrity, simplifies the UI creation flows, and improves catalog security by assigning newly created vehicles to the authenticated admin's dealership automatically.

### Key Changes
1. **User Schema Association**: Connected each admin/manager account with their physical showroom using a `dealershipId` ObjectId reference field pointing to the `Dealership` collection.
2. **Backend Secure Assignment**: When a new vehicle is registered, the API controller queries the administrator's account profile to retrieve `dealershipId` and maps the new vehicle to it.
3. **Spoofing Prevention**: Client requests attempting to send custom `dealership` or `dealershipId` parameters inside request bodies are ignored.
4. **Validation Safeguards**: Checks if the admin account is associated with a showroom before executing the creation logic. If the dealership mapping is missing, rejects the request with a `400 Bad Request` validation error.
5. **Form Cleanup**: Removed dealership selection fields from the frontend creation form modal and explicitly filtered out dealership parameters during submission payload assembly.

---

## 32. Feature Expansion 1: Public Inventory & Protected Purchase (Sprint 18)

Sprint 18 opens up the showroom inventory for anonymous visitors, allowing them to browse, search, filter, and view vehicle details and nearby dealership recommendations without signing in. However, purchasing a vehicle remains a strictly protected action that enforces authentication both on the frontend and backend.

### Key Changes
1. **Public Route Access**: Removed authentication requirements on GET requests for vehicle listings, details, search, and nearby recommendations.
2. **Protected Purchase Flow**: Enforces Bearer JWT verification on the purchase POST route. Unauthenticated purchase attempts are blocked and return a `401 Unauthorized` response.
3. **Seamless Login Redirection**: Unauthenticated visitors who click the purchase buttons on the frontend are redirected to the Login page. Their current vehicle context (ID) and purchase intent are stored in React Router's location state.
4. **Context Restoration**: Upon successful login, the application automatically redirects the user back to the showroom, re-opens the specific vehicle details modal, and completes the purchase transaction instantly without losing context.





