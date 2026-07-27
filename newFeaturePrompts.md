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
