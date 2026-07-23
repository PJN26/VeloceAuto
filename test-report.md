# Test Execution Report

**Date:** July 23, 2026  
**Status:** `PASS` ✅  
**Total Test Suites:** 9 passed, 9 total  
**Total Tests:** 67 passed, 67 total  

---

## 📊 Summary Dashboard

| Test Suite | File Path | Tests | Status |
| :--- | :--- | :---: | :---: |
| **Vehicle Management** | [vehicle.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/vehicle.test.js) | 23 | PASS ✅ |
| **Inventory Management** | [inventory.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/inventory/inventory.test.js) | 13 | PASS ✅ |
| **Vehicle Search** | [search.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/search.test.js) | 8 | PASS ✅ |
| **Auth Middleware** | [authMiddleware.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/authMiddleware.test.js) | 7 | PASS ✅ |
| **Auth Register** | [register.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/register.test.js) | 5 | PASS ✅ |
| **Auth Login** | [login.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/login.test.js) | 4 | PASS ✅ |
| **Vehicle Image Upload** | [upload.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/upload.test.js) | 3 | PASS ✅ |
| **Auth Profile** | [profile.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/profile.test.js) | 3 | PASS ✅ |
| **Health Check** | [health.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/health.test.js) | 1 | PASS ✅ |

---

## 🔍 Detailed Results by Test Suite

### 1. Vehicle Management
**File:** [backend/tests/vehicles/vehicle.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/vehicle.test.js)
* **POST /api/vehicles**
  * `[x]` should successfully create a vehicle as admin (63 ms)
  * `[x]` should successfully create a vehicle as manager (47 ms)
  * `[x]` should fail with 401 if unauthenticated (18 ms)
  * `[x]` should fail with 403 if user is customer (22 ms)
  * `[x]` should fail with 400 on validation failure (missing required fields) (19 ms)
  * `[x]` should fail with 400 on validation failure (invalid year, negative price/mileage) (28 ms)
  * `[x]` should fail with 400 on duplicate VIN (35 ms)
* **GET /api/vehicles/:id**
  * `[x]` should successfully get a vehicle by ID (36 ms)
  * `[x]` should fail with 404 for a non-existent vehicle ID (34 ms)
  * `[x]` should fail with 400 for an invalid ID format (18 ms)
* **GET /api/vehicles**
  * `[x]` should support pagination (page and limit) (49 ms)
  * `[x]` should support filtering (make, year, status, price range) (59 ms)
  * `[x]` should support sorting (price desc, price asc) (52 ms)
  * `[x]` should support fuzzy searching (38 ms)
  * `[x]` should return empty result when no vehicles match (25 ms)
* **PUT /api/vehicles/:id**
  * `[x]` should successfully update a vehicle as admin (31 ms)
  * `[x]` should successfully update a vehicle as manager (40 ms)
  * `[x]` should fail with 401 if unauthenticated (20 ms)
  * `[x]` should fail with 403 if user is customer (18 ms)
  * `[x]` should fail with 400 on validation failure (21 ms)
* **DELETE /api/vehicles/:id**
  * `[x]` should successfully delete a vehicle as admin (27 ms)
  * `[x]` should fail with 403 as manager (24 ms)
  * `[x]` should fail with 401 if unauthenticated (23 ms)

### 2. Inventory Management
**File:** [backend/tests/inventory/inventory.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/inventory/inventory.test.js)
* **POST /api/vehicles/:id/purchase**
  * `[x]` should successfully purchase a vehicle and decrease quantity by 1 (49 ms)
  * `[x]` should return 409 Conflict if vehicle is out of stock (21 ms)
  * `[x]` should return 404 if vehicle is not found (17 ms)
  * `[x]` should return 400 if vehicle ID is invalid format (15 ms)
  * `[x]` should return 401 if request is unauthorized (no token) (26 ms)
* **POST /api/vehicles/:id/restock**
  * `[x]` should successfully restock vehicle as admin (33 ms)
  * `[x]` should return 403 Forbidden for a customer user (25 ms)
  * `[x]` should return 400 for invalid quantity (negative) (21 ms)
  * `[x]` should return 400 for invalid quantity (zero) (16 ms)
  * `[x]` should return 400 for missing quantity (23 ms)
  * `[x]` should return 404 if vehicle to restock not found (22 ms)
  * `[x]` should return 400 if vehicle ID is invalid format (15 ms)
  * `[x]` should return 401 if request is unauthorized (no token) (14 ms)

### 3. Vehicle Search
**File:** [backend/tests/vehicles/search.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/search.test.js)
* **GET /api/vehicles/search**
  * `[x]` should search successfully by make (56 ms)
  * `[x]` should search successfully by model (20 ms)
  * `[x]` should search successfully by category (26 ms)
  * `[x]` should search successfully by price range (29 ms)
  * `[x]` should search successfully by combined filters (29 ms)
  * `[x]` should return empty result when no vehicles match (23 ms)
  * `[x]` should fail with 400 when query parameters are invalid (21 ms)
  * `[x]` should fail with 401 when request is unauthorized (14 ms)

### 4. Auth Middleware
**File:** [backend/tests/auth/authMiddleware.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/authMiddleware.test.js)
* **authenticateUser**
  * `[x]` should pass and attach user if token is valid (9 ms)
  * `[x]` should fail if Authorization header is missing (8 ms)
  * `[x]` should fail if token is not Bearer type (10 ms)
  * `[x]` should fail if token is invalid or malformed (8 ms)
* **authorizeRoles**
  * `[x]` should allow access if user has required role (8 ms)
  * `[x]` should allow access if user has one of multiple authorized roles (6 ms)
  * `[x]` should deny access if user role is not authorized (6 ms)

### 5. Auth Register
**File:** [backend/tests/auth/register.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/register.test.js)
* **POST /api/auth/register**
  * `[x]` should register user successfully and return user data with hashed password omitted (254 ms)
  * `[x]` should fail registration with duplicate email (248 ms)
  * `[x]` should fail validation with invalid email format (13 ms)
  * `[x]` should fail validation with password shorter than 8 characters (10 ms)
  * `[x]` should fail validation with missing required fields (10 ms)

### 6. Auth Login
**File:** [backend/tests/auth/login.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/login.test.js)
* **POST /api/auth/login**
  * `[x]` should login successfully and return token and user profile (521 ms)
  * `[x]` should fail with wrong password (445 ms)
  * `[x]` should fail with unknown email (226 ms)
  * `[x]` should fail with validation errors (230 ms)

### 7. Vehicle Image Upload
**File:** [backend/tests/vehicles/upload.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/upload.test.js)
* **Vehicle Image Upload**
  * `[x]` should upload an image and save the secure url (53 ms)
  * `[x]` should reject file types that are not supported (68 ms)
  * `[x]` should reject files exceeding 5MB (278 ms)

### 8. Auth Profile
**File:** [backend/tests/auth/profile.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/auth/profile.test.js)
* **GET /api/auth/profile**
  * `[x]` should return 200 OK and user profile data (46 ms)
  * `[x]` should return 401 Unauthorized when token is missing (13 ms)
  * `[x]` should return 401 Unauthorized when token is invalid (13 ms)

### 9. Health Check
**File:** [backend/tests/health.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/health.test.js)
* **GET /api/health**
  * `[x]` should return 200 OK and success json structure (44 ms)

---

## ⚙️ Environment Details
- **Test Framework:** Jest (v30.4.2)
- **Node Environment:** `test`
- **Execution Mode:** `--runInBand --detectOpenHandles`
- **Database:** MongoDB Memory Server (in-memory MongoDB database)
- **Total Run Time:** 20.967 s
