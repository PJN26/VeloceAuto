# New Feature Enhancements

This document details all the architectural, security, and user experience enhancements added to the **VeloceAuto Car Dealership Inventory System** after the original single-dealership implementation was completed (commencing from Sprint 14). 

These enhancements transition VeloceAuto from a single-showroom catalog into a robust, multi-dealership platform featuring geographic recommendation engines, secure server-side dealership assignments, anonymous customer catalog browsing, and state-preserving protected checkout flows.

---

# Feature Expansion 1

The objective of **Feature Expansion 1** is to scale the dealership platform globally by introducing multiple showroom locations, implementing a nearby vehicle suggestion funnel for out-of-stock items, securing inventory management roles, and providing public showroom access with protected purchasing.

---

# Sprint 14 — Dealership Foundation

### Overview
To support multiple physical showrooms, Sprint 14 introduced the `Dealership` foundation. Previously, vehicles were stored in a flat catalog. Dealership support establishes physical site ownership for each vehicle profile, preparing the ground for geo-proximity recommendation logic.

### Dealership Data Model
A new `Dealership` collection was created with properties validating geographic coordinates (latitude and longitude boundaries) and contact details:
- `name` (String, Required)
- `address` (String, Required)
- `city` (String, Required)
- `state` (String, Required)
- `country` (String, Required)
- `phone` (String, Required)
- `email` (String, Optional)
- `latitude` (Number, Required, Valid Range: `[-90, 90]`)
- `longitude` (Number, Required, Valid Range: `[-180, 180]`)

### Vehicle → Dealership Relationship
The `Vehicle` Mongoose schema was updated to store an optional ObjectId reference pointing to the `Dealership` collection:
```javascript
dealership: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Dealership',
  required: false
}
```

### Automatic Population
Using Mongoose population query adapters, requests for vehicle profiles automatically resolve and embed the associated dealership details. This ensures the frontend receives the full dealership context in a single round-trip:
```javascript
// Example in VehicleRepository
async findById(id) {
  return await Vehicle.findById(id).populate('dealership');
}
```

### Architectural & Directory Changes
To maintain SOLID principles and Clean Architecture, new modular layers were introduced:
1. **Model Layer**: [Dealership.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/src/models/Dealership.js) maps schema constraints.
2. **Validator Layer**: [dealershipValidators.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/src/validators/dealershipValidators.js) validates parameters (Joi checks for valid coordinates).
3. **Repository Layer**: `DealershipRepository.js` encapsulates database operations.
4. **Service Layer**: `DealershipService.js` coordinates validation and creation rules.

### Database Relationship Diagram
```mermaid
erDiagram
    Dealership {
        ObjectId _id PK
        string name
        string address
        string city
        string state
        string country
        string phone
        string email
        double latitude
        double longitude
    }
    Vehicle {
        ObjectId _id PK
        string make
        string model
        int year
        string vin
        double price
        int quantity
        ObjectId dealership FK
        ObjectId createdBy FK
    }
    User {
        ObjectId _id PK
        string name
        string email
        string role
        ObjectId dealershipId FK
    }
    Dealership ||--o{ Vehicle : "hosts"
    Dealership ||--o{ User : "employs"
    User ||--o{ Vehicle : "registers"
```

---

# Sprint 15 — Nearby Recommendation Engine

### Problem Statement
When a user attempts to purchase a vehicle that is currently sold out (`quantity === 0`), returning a flat conflict page diminishes user engagement. To optimize the sales funnel, Sprint 15 introduced a backend Nearby Recommendation Engine to automatically suggest alternative options available at other showrooms.

### Recommendation Algorithm
The recommendation engine executes the following logic when `GET /api/vehicles/:id/nearby` is queried:
1. **Stock Check**: If the target vehicle has `quantity > 0`, it immediately returns empty recommendation arrays (no redundant database calculations are run).
2. **Same Vehicle Matching**: Filters other vehicles where `make` and `model` match the target, are located at other dealerships (`dealership != target.dealership`), and have `quantity > 0`.
3. **Similar Vehicle Matching**: Finds alternatives in the same category (e.g. Coupe, SUV, Sedan) located at other showrooms with `quantity > 0` and a price within `±20%` of the target's price. Vehicles already recommended in the "Same Vehicle" list are excluded.
4. **Distance Sorting**: Distance sorting computes the distance using the **Haversine Formula** based on latitude and longitude coordinates. Candidates are sorted ascending (closest first).

### Great-Circle Proximity Calculation
The **Haversine Formula** determines the shortest path between two points on a sphere (the Earth):
$$d = 2r \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \text{lat}}{2}\right) + \cos(\text{lat}_1) \cos(\text{lat}_2) \sin^2\left(\frac{\Delta \text{lon}}{2}\right)}\right)$$
Where $r = 6371\text{ km}$ (Earth radius).

### Nearby API Response Format
```json
{
  "success": true,
  "message": "Recommendations retrieved successfully",
  "data": {
    "sameCars": [
      {
        "vehicle": { ... },
        "dealership": {
          "name": "Dearborn Showroom",
          "latitude": 42.3223,
          "longitude": -83.1763
        },
        "distance": 11.23
      }
    ],
    "similarCars": [
      {
        "vehicle": { ... },
        "dealership": {
          "name": "Ann Arbor Showroom",
          "latitude": 42.2808,
          "longitude": -83.7430
        },
        "distance": 58.45
      }
    ]
  }
}
```

### Recommendation Request Flow
```mermaid
sequenceDiagram
    autonumber
    Client->>API: GET /api/vehicles/:id/nearby
    API->>Database: Fetch Target Vehicle + Dealership Details
    Database-->>API: Target Vehicle Profile
    alt Vehicle is in Stock (quantity > 0)
        API-->>Client: Return { sameCars: [], similarCars: [] }
    else Vehicle is Out of Stock (quantity === 0)
        API->>Database: Query same make/model (diff dealership, qty > 0)
        API->>Database: Query same category (diff dealership, price ±20%, qty > 0)
        Database-->>API: Candidate Vehicles & Dealership Locations
        Note over API: Filter out duplicates from similar cars list
        Note over API: Compute Haversine Distance (km) for each candidate
        Note over API: Sort lists by distance ascending
        API-->>Client: Return Same & Similar Recommendations Lists
    end
```

---

# Sprint 16 — Nearby Dealership Experience

### Vehicle Details Modal Integration
To bring nearby suggestions to the client user experience, a new sub-panel was added to the vehicle details page. If a shopper views a vehicle that is currently sold out, the details modal displays alternative availability details dynamically.

### Available Nearby Section
When active, the modal embeds the `<NearbyRecommendations />` component. It renders cards for alternative matches, grouped into:
- **Same Vehicle Available Nearby**: Direct matches at different branches.
- **Similar Vehicles You May Like**: Alternates in the same category and price bracket.

### Component UX States
- **Loading State**: Displays animated loading skeleton cards matching showroom aesthetics to avoid layout shifts.
- **Empty State**: Renders a friendly illustration and status messaging when no close showroom options are available.
- **Error State**: Displays a clean status error panel if API connection issues occur, keeping rest of the page active.
- **Responsiveness**: Displays recommendation cards in single-column grids on mobile views, shifting to double-column grids on desktop viewports.

---

# Sprint 17 — Automatic Dealership Assignment

### Security Flaw in Client-side Assignment
Previously, the frontend vehicle creation form included a dropdown field to assign a vehicle to a dealership. This design presented two main issues:
1. **Security Vulnerability**: A malicious user could modify request payloads to register vehicles to dealerships they did not own.
2. **UX Friction**: Admin users had to manually find and select their own location during registration.

### Backend Secure Dealership Assignment
To resolve these issues, dealership assignment was moved entirely to the backend. Admin and Manager accounts are now mapped to their physical showroom location in the database using a `dealershipId` reference.

When a vehicle is created:
1. The backend inspects the administrator's JWT token payload.
2. It queries the user profile to fetch the associated `dealershipId`.
3. It assigns this dealership ID to the new vehicle automatically on the server.
4. If the administrator profile has no associated `dealershipId`, the request is rejected with a `400 Bad Request` validation error.

### Secure Assignment Flow
```mermaid
flowchart TD
    A[Admin Login] -->|Returns JWT| B(Client Application)
    B -->|POST /api/vehicles with JWT Header| C[Auth Middleware]
    C -->|Decodes Token & populates req.user| D[Vehicle Service]
    D -->|Query Admin User Profile| E{Has dealershipId?}
    E -->|No| F[Return 400 Validation Error]
    E -->|Yes| G[Assign vehicle.dealership = admin.dealershipId]
    G -->|Save to DB| H[Return 210 Created]
```

---

# Sprint 18 — Public Showroom & Protected Purchase

### Public Showroom Browsing
To make shopping more convenient, guest users can browse, search, filter, and view vehicle details and nearby recommendations on the dashboard without logging in first.

### Protected Purchase Action
While catalog queries are public, completing a purchase remains a protected action. The `POST /api/vehicles/:id/purchase` route enforces Bearer JWT checks, rejecting anonymous purchase requests with `410 Unauthorized`.

### State-Preserving Login Redirection
If an unauthenticated user clicks the "Purchase" button:
1. The frontend prevents the purchase action.
2. It redirects the user to `/login`, storing the showroom route, target vehicle ID, and purchase intent in React Router's location state:
   ```javascript
   navigate('/login', {
     state: { from: '/dashboard', selectVehicleId: _id, autoPurchase: true }
   });
   ```
3. After the user logs in, the login page redirects them back to `/dashboard`, preserving the state parameters.
4. The dashboard detects the redirection state on mount, opens the details modal for the target vehicle automatically, and completes the purchase transaction immediately.

### Public Showroom and Protected Purchase Flow
```mermaid
flowchart TD
    A[Anonymous Guest] -->|Accesses Showroom| B[Browse, Search & Filter Vehicles]
    B -->|Selects Vehicle| C[View Details & Recommendations]
    C -->|Clicks Buy Now| D{Is Authenticated?}
    D -->|Yes| E[Process Purchase transaction]
    D -->|No| F[Redirect to /login with state]
    F -->|User logs in| G[Redirect back to Showroom with state]
    G -->|Restores Context| H[Open Details Modal & Auto-trigger Purchase]
    H -->I[Purchase Completed]
```

---

# Architecture Changes

### Data Model Relationships
```mermaid
classDiagram
    class User {
        +ObjectId _id
        +string name
        +string email
        +string role
        +ObjectId dealershipId
    }
    class Vehicle {
        +ObjectId _id
        +string make
        +string model
        +double price
        +int quantity
        +ObjectId dealership
        +ObjectId createdBy
    }
    class Dealership {
        +ObjectId _id
        +string name
        +double latitude
        +double longitude
    }
    User "1" --> "1" Dealership : belongs to
    Vehicle "many" --> "1" Dealership : stored at
    Vehicle "many" --> "1" User : registered by
```

### Feature Request Flow Evolution
```mermaid
graph TD
    subgraph Client App
        Auth[Guest / Authenticated Session]
        Catalog[Dashboard Showroom View]
    end
    
    subgraph Public Endpoints
        List[GET /api/vehicles]
        Search[GET /api/vehicles/search]
        Nearby[GET /api/vehicles/:id/nearby]
    end
    
    subgraph Protected Endpoints
        Purchase[POST /api/vehicles/:id/purchase]
        CRUD[POST, PUT, DELETE /api/vehicles]
    end

    Auth -->|Guest Access| Public
    Auth -->|JWT Session| Protected
    
    subgraph Public
        List
        Search
        Nearby
    end
    
    subgraph Protected
        Purchase
        CRUD
    end
    
    Public -->|Return payload| Catalog
    Protected -->|Require JWT verification| Database[(MongoDB)]
```

---

# New APIs

All endpoints added or modified after Sprint 13:

| Method | Endpoint | Description | Authentication | Access Role |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/vehicles` | List all vehicles with optional filters, pagination, and sorting | Public | All (Anonymous & Members) |
| **GET** | `/api/vehicles/search` | Search vehicles using filters (make, model, price range) | Public | All (Anonymous & Members) |
| **GET** | `/api/vehicles/:id` | Retrieve details for a single vehicle by ID | Public | All (Anonymous & Members) |
| **GET** | `/api/vehicles/:id/nearby` | Retrieve nearby recommendations if out of stock | Public | All (Anonymous & Members) |
| **POST** | `/api/vehicles/:id/purchase`| Complete purchase for a vehicle, decrementing stock by 1 | Protected | Members (Customer/Manager/Admin) |
| **POST** | `/api/vehicles/:id/restock` | Restock inventory by incrementing vehicle quantity | Protected | Admin |
| **POST** | `/api/vehicles` | Create new vehicle (automatically assigned to admin's showroom) | Protected | Admin, Manager |
| **PUT** | `/api/vehicles/:id` | Update vehicle specifications and details | Protected | Admin, Manager |
| **DELETE**| `/api/vehicles/:id` | Delete vehicle listing from database catalog | Protected | Admin |

---

# Database Changes

### Dealerships Collection
A new collection `dealerships` was created to manage physical locations:
- **Indexes**: Added 2D sphere index support on coordinates for geographic queries.
- **Fields**: Latitude and longitude fields require numerical values representing coordinate offsets.

### Vehicles Collection Update
- **Field Addition**: `dealership` (ObjectId, ref: 'Dealership') links the vehicle to a showroom location.
- **Field Addition**: `quantity` (Number, default: 0, min: 0) tracks available stock.
- **Indexes**: Compound index on `{ make: 1, model: 1 }` and unique index on `vin`.

### Users Collection Update
- **Field Addition**: `dealershipId` (ObjectId, ref: 'Dealership') maps admins and managers to their physical showroom.

---

# Security Improvements

1. **Backend Dealership Assignment**: The server retrieves and assigns `dealershipId` from the administrator's JWT session details, preventing spoofing.
2. **Protected Checkouts**: The purchase action is validated on the backend. Guests cannot purchase vehicles directly, returning `401 Unauthorized` responses.
3. **Role-Based Access Control**: Admins and Managers are validated against role hierarchies before execution of CRUD and restocking endpoints.

---

# User Experience Improvements

- **Seamless Checkouts**: Unauthenticated shoppers are redirected to login and returned to their target page, auto-purchasing the vehicle once authenticated.
- **Geographic recommendations**: When a vehicle is sold out, users are shown nearby recommendations sorted by distance.
- **Interactive UI**: Added skeleton cards for loading states, status indicators, and responsive views for mobile devices.

---

# Testing

- **TDD Workflow**: We followed a Test-Driven Development (TDD) cycle. For each feature, failing integration tests were created to define the requirements before writing implementation code.
- **Backend Testing**: Created [publicInventory.test.js](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/backend/tests/vehicles/publicInventory.test.js) and updated existing test files. Tests are run locally against an in-memory database instance (`mongodb-memory-server`) to isolate test runs.
- **Frontend Testing**: Created Vitest component tests in [NearbyRecommendations.test.jsx](file:///e:/Placement/Incubyte_Project/car-dealership-inventory/frontend/src/components/vehicle/NearbyRecommendations.test.jsx) covering all states (loading, recommendations list, empty and error displays).
- **Regression Checks**: Validated that all 99 backend integration tests and 5 frontend unit tests pass cleanly.

---

# Future Enhancements

1. **Super Admin Dashboard**: Introduce a global dashboard for super-administrators to manage multiple showrooms, reassign staff, and track multi-site performance.
2. **Internal Showroom Transfers**: Allow staff to transfer stock between showrooms to optimize inventory levels.
3. **Showroom Reservation System**: Allow users to reserve a vehicle online for up to 48 hours before purchasing.
4. **Google Maps Integration**: Add interactive maps to display alternative vehicle recommendations.
5. **Real-time Inventory Synchronization**: Use WebSockets to update stock levels on the frontend in real time.

---

# Changelog

| Sprint | Feature | Status | Summary |
| :--- | :--- | :--- | :--- |
| **Sprint 14**| Dealership Foundation | Completed | Introduced `Dealership` model and linked vehicles to showrooms. |
| **Sprint 15**| Recommendation Engine | Completed | Implemented backend recommendation engine sorting options by distance using the Haversine formula. |
| **Sprint 16**| Recommendation UI | Completed | Added nearby recommendations to the frontend details modal, with loading, empty, and error states. |
| **Sprint 17**| Automatic Showroom Mapping | Completed | Moved dealership assignment to the backend to assign new vehicles to the creator admin's showroom automatically. |
| **Sprint 18**| Public Showroom Access | Completed | Made the showroom catalog public while protecting purchase actions and preserving user context on login redirection. |

# Summary of Recommendation Match Conditions

For quick reference, the matching rules used to populate out-of-stock suggestions are summarized below:

| Recommendation Group | Matching Criteria | Dealership Condition | Price Bound | Inventory Status | Distance / Sort Ordering |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Same Cars** | Same `make` and `model` | Different dealership branch | N/A | In stock (`quantity > 0`) | Calculated using the **Haversine Formula** (sorted ascending, closest first) |
| **Similar Cars** | Same vehicle `category` (excluding items in *Same Cars*) | Different dealership branch | Within `±20%` of target price | In stock (`quantity > 0`) | Calculated using the **Haversine Formula** (sorted ascending, closest first) |

---

# Conclusion

The enhancements introduced in **Feature Expansion 1** scale the single-showroom catalog of VeloceAuto into a secure, multi-showroom platform. By implementing geographic suggestions for sold-out cars, securing dealership assignments, and providing public showroom access with state-preserving checks, the platform optimizes the user experience while maintaining security and backward compatibility.

