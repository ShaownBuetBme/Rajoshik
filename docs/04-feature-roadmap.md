# 04 - Feature Implementation Roadmap

Implement in this order.

## Phase 1 - Foundation

1. Initialize project with TypeScript.
2. Configure env management.
3. Connect PostgreSQL and run first migration.
4. Add linting, formatting, and test setup.

## Phase 2 - Catalog + Product Details

1. Implement `GET /api/products` with filtering by category.
2. Implement `GET /api/products/:slug`.
3. Build category pages: men, women, children.
4. Build product detail page with color/size selectors.

## Phase 3 - Cart + Checkout

1. Implement cart create/get/update/delete APIs.
2. Add cart persistence (cookie/session/user cart).
3. Build checkout page with address form.
4. Add mock payment and order creation.

## Phase 4 - Authentication

1. Register + hashed password storage.
2. Email verification token flow.
3. Login/logout.
4. Forgot password + reset token.

## Phase 5 - Admin Panel

1. Enforce admin route protection.
2. Product create/update/delete pages.
3. Variant + inventory management UI.
4. Publish/unpublish product state.

## Phase 6 - Hardening

1. Validate all inputs with schema validation.
2. Add rate limiting and anti-abuse controls.
3. Add security headers and CSRF protection.
4. Add automated tests for auth, cart, checkout.

## Phase 7 - Deployment

1. Setup hosting and env vars.
2. Run migrations on production DB.
3. Enable logs and error monitoring.
4. Smoke-test key user journeys.
