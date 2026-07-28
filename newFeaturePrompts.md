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

---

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

---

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

---

# =====================================================
# FEATURE EXPANSION 1
# SPRINT 17 — AUTOMATIC DEALERSHIP ASSIGNMENT
# =====================================================

PROJECT

VeloceAuto - Car Dealership Inventory System

========================================================
BACKGROUND
========================================================

Vehicles currently support dealership ownership.

When creating a vehicle, dealership ownership should NOT be supplied by the frontend.

Instead, the backend must automatically assign the vehicle to the authenticated inventory admin's dealership.

This improves security by preventing dealership spoofing and simplifies the vehicle creation flow.

========================================================
OBJECTIVE
========================================================

Modify the vehicle creation flow so that every new vehicle is automatically assigned to the logged-in admin's dealership.

The frontend must never send or select a dealership when creating a vehicle.

========================================================
FEATURE REQUIREMENTS
========================================================

1. Automatically assign the authenticated user's dealership to the vehicle.
2. Ignore any client-provided `dealership` or `dealershipId` inside the request body.
3. Reject vehicle creation if the authenticated user has no associated dealership mapping.

========================================================
GIT CHECKPOINTS
========================================================

Checkpoint 1: test: add automatic dealership assignment tests
Checkpoint 2: feat: automatically assign dealership during vehicle creation
Checkpoint 3: refactor: remove dealership input from vehicle creation flow
Checkpoint 4: docs: document automatic dealership assignment

---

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
