# Backend Design Specification: Car Dealership Inventory System

This document outlines the detailed system design, collection schemas, relationships, API contracts, validations, and security protocols for the Backend of the Car Dealership Inventory System.

---

## 1. MongoDB Collections Design

### Collection: `users`
Contains the accounts, credentials, and roles of the system users.

| Field | Data Type | Required | Default Value | Index | Validation Rules |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Yes | Auto-generated | Primary Key | Standard MongoDB ObjectId format |
| `name` | `String` | Yes | None | None | Min 2, max 50 characters, letters/spaces only, trimmed |
| `email` | `String` | Yes | None | Unique (Ascending) | Trimmed, lowercase, RFC 5322 regex match |
| `passwordHash` | `String` | Yes | None | None | Bcrypt hash, exact 60-character length string |
| `role` | `String` | Yes | `"customer"` | None | Enum: `["customer", "admin"]` |
| `createdAt` | `Date` | Yes | `Date.now` | None | Valid Date object |
| `updatedAt` | `Date` | Yes | `Date.now` | None | Valid Date object |

### Collection: `vehicles`
Contains the details and inventory status of catalog items.

| Field | Data Type | Required | Default Value | Index | Validation Rules |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Yes | Auto-generated | Primary Key | Standard MongoDB ObjectId format |
| `make` | `String` | Yes | None | Ascending | Min 1, max 50 characters, trimmed |
| `model` | `String` | Yes | None | Ascending | Min 1, max 50 characters, trimmed |
| `category` | `String` | Yes | None | Ascending | Min 1, max 50 characters, trimmed |
| `price` | `Number` | Yes | None | Ascending | Decimal/Integer, positive, min value `0` |
| `quantity` | `Number` | Yes | `0` | None | Unsigned Integer, min value `0` |
| `createdAt` | `Date` | Yes | `Date.now` | None | Valid Date object |
| `updatedAt` | `Date` | Yes | `Date.now` | None | Valid Date object |

### Collection: `transactions` *(Required for auditing purchases)*
Stores sales events for inventory tracking and customer receipts.

| Field | Data Type | Required | Default Value | Index | Validation Rules |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Yes | Auto-generated | Primary Key | Standard MongoDB ObjectId format |
| `userId` | `ObjectId` | Yes | None | Ascending | Valid reference to `users._id` |
| `vehicleId` | `ObjectId` | Yes | None | Ascending | Valid reference to `vehicles._id` |
| `quantity` | `Number` | Yes | None | None | Positive Integer, min value `1` |
| `totalPrice` | `Number` | Yes | None | None | Decimal/Integer, positive, min value `0` |
| `purchaseDate` | `Date` | Yes | `Date.now` | None | Valid Date object |

---

## 2. Collection Relationships

The entities are structurally linked via standard referencing patterns:

```mermaid
erDiagram
    users {
        ObjectId _id PK
        string email UK
        string role
    }
    vehicles {
        ObjectId _id PK
        string make
        number price
        number quantity
    }
    transactions {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId vehicleId FK
        number quantity
        number totalPrice
    }

    users ||--o{ transactions : "places"
    vehicles ||--o{ transactions : "included_in"
```

*   **Many-to-Many Relationship**: A `user` can purchase multiple `vehicles`, and a single `vehicle` catalog definition can be bought by multiple `users`. This many-to-many relationship is resolved by the `transactions` collection, which serves as an associative entity.
*   **Referential Constraints**: 
    *   `transactions.userId` refers to `users._id`.
    *   `transactions.vehicleId` refers to `vehicles._id`.
    *   If a vehicle is deleted, either corresponding transactions are cascade deleted, or the system prevents deletion when active transactions exist (recommended for accounting audit trails).

---

## 3. Mongoose Model Design

Mongoose schemas are engineered to encapsulate hooks, options, and methods to maintain clean architecture boundaries:

### User Model Hooks & Transforms
*   **Pre-Save Hash Hook**: A middleware checks if `password` is modified, then hashes it with `bcrypt` (12 salt rounds) before writing.
*   **Authentication Helper Method**: Expose `userSchema.methods.comparePassword(candidatePassword)` returning a boolean promise.
*   **JSON Transformer**: Configure schema options `toJSON: { transform: (doc, ret) => { delete ret.passwordHash; return ret; } }` to ensure sensitive credentials are never leaked.

### Vehicle Model Design
*   **Compound Text Index**: A compound index `{ make: "text", model: "text", category: "text" }` is created to support optimized full-text search capability.
*   **Virtual Properties**: Dynamic flags (e.g. `isAvailable` virtual returning `quantity > 0`) can be computed safely on retrieve.

---

## 4. API Endpoints Contract

All URLs are version-prefixed with `/api/v1`.

### Authentication Endpoints

#### 1. POST `/api/v1/auth/register`
*   **Purpose**: Creates a guest user account as a customer.
*   **Auth Required**: No (Public)
*   **User Role**: Guest
*   **Request Body**:
    ```json
    {
      "name": "John Doe",
      "email": "john.doe@example.com",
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
          "email": "john.doe@example.com",
          "role": "customer"
        }
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Email already registered or validation rules failed)

#### 2. POST `/api/v1/auth/login`
*   **Purpose**: Authenticates a user and issues a stateless JWT.
*   **Auth Required**: No (Public)
*   **User Role**: Guest
*   **Request Body**:
    ```json
    {
      "email": "john.doe@example.com",
      "password": "Password123!"
    }
    ```
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Login successful",
      "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "user": {
          "id": "60d000000000000000000001",
          "name": "John Doe",
          "email": "john.doe@example.com",
          "role": "customer"
        }
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Missing fields or malformed JSON)
    *   `401 Unauthorized` (Invalid email or password)

---

### Vehicles Endpoints

#### 3. POST `/api/v1/vehicles`
*   **Purpose**: Adds a new vehicle profile to the catalog.
*   **Auth Required**: Yes
*   **User Role**: `admin`
*   **Request Body**:
    ```json
    {
      "make": "Toyota",
      "model": "RAV4",
      "category": "SUV",
      "price": 31000.00,
      "quantity": 5
    }
    ```
*   **Success Response** (HTTP `201 Created`):
    ```json
    {
      "success": true,
      "message": "Vehicle added successfully",
      "data": {
        "vehicle": {
          "id": "60d000000000000000000002",
          "make": "Toyota",
          "model": "RAV4",
          "category": "SUV",
          "price": 31000.00,
          "quantity": 5
        }
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Invalid input formats)
    *   `401 Unauthorized` (Missing token)
    *   `403 Forbidden` (User role is `customer`)

#### 4. GET `/api/v1/vehicles`
*   **Purpose**: Retrieves a list of vehicles with filters and pagination.
*   **Auth Required**: Yes
*   **User Role**: `admin`, `customer`
*   **Query Parameters**:
    *   `page`: Number (Default: `1`)
    *   `limit`: Number (Default: `10`)
    *   `category`: String (Filter, Optional)
    *   `make`: String (Filter, Optional)
    *   `minPrice`: Number (Filter, Optional)
    *   `maxPrice`: Number (Filter, Optional)
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Vehicles fetched successfully",
      "data": {
        "vehicles": [
          {
            "id": "60d000000000000000000002",
            "make": "Toyota",
            "model": "RAV4",
            "category": "SUV",
            "price": 31000.00,
            "quantity": 5
          }
        ],
        "pagination": {
          "currentPage": 1,
          "limit": 10,
          "totalPages": 1,
          "totalResults": 1,
          "hasNextPage": false,
          "hasPrevPage": false
        }
      }
    }
    ```

#### 5. GET `/api/v1/vehicles/search`
*   **Purpose**: Performs full-text or prefix query matching on vehicle specifications.
*   **Auth Required**: Yes
*   **User Role**: `admin`, `customer`
*   **Query Parameters**:
    *   `q`: String (Search keyword, e.g. "Toyota RAV4")
    *   `page`: Number (Default: `1`)
    *   `limit`: Number (Default: `10`)
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Search completed successfully",
      "data": {
        "vehicles": [
          {
            "id": "60d000000000000000000002",
            "make": "Toyota",
            "model": "RAV4",
            "category": "SUV",
            "price": 31000.00,
            "quantity": 5
          }
        ],
        "pagination": {
          "currentPage": 1,
          "limit": 10,
          "totalPages": 1,
          "totalResults": 1,
          "hasNextPage": false,
          "hasPrevPage": false
        }
      }
    }
    ```

#### 6. PUT `/api/v1/vehicles/:id`
*   **Purpose**: Modifies vehicle catalog item specifications.
*   **Auth Required**: Yes
*   **User Role**: `admin`
*   **Request Parameters**:
    *   `id`: `ObjectId` (e.g. `60d000000000000000000002`)
*   **Request Body**:
    ```json
    {
      "price": 32500.00
    }
    ```
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Vehicle updated successfully",
      "data": {
        "vehicle": {
          "id": "60d000000000000000000002",
          "make": "Toyota",
          "model": "RAV4",
          "category": "SUV",
          "price": 32500.00,
          "quantity": 5
        }
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Invalid payload parameters)
    *   `404 Not Found` (Vehicle matches no active ID)

#### 7. DELETE `/api/v1/vehicles/:id`
*   **Purpose**: Removes a vehicle catalog item permanently.
*   **Auth Required**: Yes
*   **User Role**: `admin`
*   **Request Parameters**:
    *   `id`: `ObjectId`
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Vehicle deleted successfully",
      "data": null
    }
    ```
*   **Error Responses**:
    *   `404 Not Found` (Vehicle not found)

---

### Inventory Endpoints

#### 8. POST `/api/v1/vehicles/:id/purchase`
*   **Purpose**: Processes a purchase of a vehicle, decreasing its stock and recording a transaction.
*   **Auth Required**: Yes
*   **User Role**: `customer`
*   **Request Parameters**:
    *   `id`: `ObjectId` (Vehicle ID)
*   **Request Body**:
    ```json
    {
      "quantity": 1
    }
    ```
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Purchase successful",
      "data": {
        "transaction": {
          "id": "60d000000000000000000003",
          "userId": "60d000000000000000000001",
          "vehicleId": "60d000000000000000000002",
          "quantity": 1,
          "totalPrice": 32500.00,
          "purchaseDate": "2026-07-22T13:30:00.000Z"
        },
        "remainingStock": 4
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Stock limit exceeded or invalid quantity values)
    *   `404 Not Found` (Vehicle matches no active ID)

#### 9. POST `/api/v1/vehicles/:id/restock`
*   **Purpose**: Adds stock capacity to a catalog vehicle profile.
*   **Auth Required**: Yes
*   **User Role**: `admin`
*   **Request Parameters**:
    *   `id`: `ObjectId` (Vehicle ID)
*   **Request Body**:
    ```json
    {
      "quantity": 10
    }
    ```
*   **Success Response** (HTTP `200 OK`):
    ```json
    {
      "success": true,
      "message": "Vehicle restocked successfully",
      "data": {
        "vehicleId": "60d000000000000000000002",
        "newQuantity": 14
      }
    }
    ```
*   **Error Responses**:
    *   `400 Bad Request` (Restock count must be positive integer)
    *   `404 Not Found` (Vehicle matches no active ID)

---

## 5. Fields Validation Rules

Validation schema validations are checked asynchronously via Joi:

| Field | Location | Validation Rules |
| :--- | :--- | :--- |
| `name` | Request Body | `String`, min length 2, max length 50, letters and spaces only, required |
| `email` | Request Body | `String`, format must match standard email pattern, lowercase, required |
| `password` | Request Body | `String`, min 8, max 100, must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special symbol |
| `make` | Request Body | `String`, min 1, max 50, alphanumeric/spaces, required on creation |
| `model` | Request Body | `String`, min 1, max 50, alphanumeric/spaces, required on creation |
| `category` | Request Body | `String`, min 1, max 50, alphanumeric, required on creation |
| `price` | Request Body | `Number`, min `0`, max `10000000`, numeric decimals up to two places, required |
| `quantity` | Request Body | `Number`, integer, minimum value `0` (on creation/restock), required |
| `quantity` (Purchase) | Request Body | `Number`, integer, minimum value `1` |
| `id` | Route Param | `String`, matches a 24-character hexadecimal MongoDB ObjectId pattern |

---

## 6. Error Response Standard

The server returns a structured JSON payload for errors. Operational error handlers format responses in this exact format:

### Generic Structure:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "High-level developer message.",
    "details": []
  }
}
```

### Response Variations:

#### Validation Errors (HTTP `400 Bad Request`)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more input fields failed validation rules.",
    "details": [
      {
        "field": "password",
        "issue": "Password must be at least 8 characters long and contain a special character."
      }
    ]
  }
}
```

#### Authentication Errors (HTTP `401 Unauthorized`)
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHENTICATED",
    "message": "Access token is missing, expired, or invalid.",
    "details": []
  }
}
```

#### Authorization Errors (HTTP `403 Forbidden`)
```json
{
  "success": false,
  "error": {
    "code": "FORBIDDEN_ACCESS",
    "message": "You lack sufficient permissions to perform this operation.",
    "details": []
  }
}
```

#### Not Found Errors (HTTP `404 Not Found`)
```json
{
  "success": false,
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "The requested resource could not be found.",
    "details": []
  }
}
```

#### Server Errors (HTTP `500 Internal Server Error`)
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_SERVER_ERROR",
    "message": "An unexpected error occurred. Please try again later.",
    "details": []
  }
}
```

---

## 7. Success Response Standard

All successful endpoints return a standard response structure:

```json
{
  "success": true,
  "message": "Action description message",
  "data": {}
}
```
*   `success`: Always `true` for HTTP 2xx statuses.
*   `message`: Brief summary description of what action occurred.
*   `data`: Response payload object or collection array. Set to `null` if there is no response payload (e.g. `DELETE` operations).

---

## 8. Pagination Design

Pagination protects database memory footprint and reduces HTTP response payload size. The GET `/vehicles` catalog route implements pagination mathematically:

### Query Parameters
*   `page`: Selected index page (minimum: `1`, default: `1`).
*   `limit`: Page size parameter (minimum: `1`, maximum: `100`, default: `10`).

### Offset Execution
```javascript
const skip = (page - 1) * limit;
const results = await Vehicle.find(filters).skip(skip).limit(limit);
```

### Pagination Object Template
The pagination block includes flags:
```json
{
  "currentPage": 1,
  "limit": 10,
  "totalPages": 5,
  "totalResults": 48,
  "hasNextPage": true,
  "hasPrevPage": false
}
```

---

## 9. Search Design

The search feature is accessed via `GET /api/v1/vehicles/search?q={query}`.

### Text Search Mechanics
*   **Search Target**: MongoDB Compound Text Index created on `{ make: "text", model: "text", category: "text" }`.
*   **Query Match Execution**:
    ```javascript
    const searchFilter = { $text: { $search: q } };
    const vehicles = await Vehicle.find(searchFilter, { score: { $meta: "textScore" } })
                                  .sort({ score: { $meta: "textScore" } });
    ```
*   **Alternative Fallback (Fuzzy/Partial String Matching)**:
    If full-word search is insufficient, regex matching is supported on query parameter filters:
    ```javascript
    const regexFilter = {
      $or: [
        { make: { $regex: q, $options: "i" } },
        { model: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } }
      ]
    };
    ```

---

## 10. Security Considerations

To ensure the backend application is secure and production-ready:

1.  **JWT Integrity**: Signed via dynamic environment variable keys with expiration. Tokens include `role` and `id` keys. Tokens are extracted from `Authorization: Bearer <token>` Headers.
2.  **NoSQL Injection Defense**: Use mongoose's built-in query validations and apply sanitization middleware to remove structural characters (`$`, `.`) from parameters.
3.  **Cross-Origin Isolation**: CORS rules configured to only allow requests from approved frontend origins.
4.  **Rate Limiter Middleware**: Limit endpoint traffic per source IP to prevent brute-forcing endpoints (e.g. login).
5.  **CORS & Secure Headers**: Helmet headers configured to mitigate cross-site scripting (XSS), code sniffing, and frame execution attacks.

---

## 11. API Versioning Strategy

*   **Strategy**: **URL Path Versioning** (`/api/v1/...`).
*   **Justification**:
    *   **Transparency**: Provides immediate, visible API contract stability.
    *   **Caching**: Allows proxies and CDNs to cache versioned requests reliably.
    *   **Simplicity**: Clear separation of routing trees within Express routing routers (`routes/v1/index.js`).

---

## 12. Future Scalability Suggestions

For high traffic and scale demands:

1.  **Redis Cache Layer**: Implement Redis caching for read operations (`GET /api/v1/vehicles`) to reduce direct reads on MongoDB.
2.  **Database Replica Distribution**: Configure MongoDB with write queries targeted on Primary nodes, and query reads distributed across Secondary replication instances.
3.  **Message Queue Transaction Processing**: Move purchase transactions processing to a queue framework (e.g., BullMQ) to handle heavy concurrency spikes during inventory flash sales.
4.  **Microservices Decomposition**: Decouple the monolithic app into separate server modules: User/Authentication Service and Catalog/Inventory Transaction Service.
