# Rajoshik - Learning E-Store Project (Instruction-Only)

This repository is an implementation guide for building a clothing e-store from scratch.
You will write all code yourself, following these instructions.

## Project Goal

Build a secure web store with:

- Public catalog for Men, Women, Children
- Product listing and detail pages
- Add to cart and checkout flow
- User authentication (signup, login, verification, reset password)
- Admin interface for adding and managing products
- Basic order and payment flow (learning-safe sandbox)

No production code is provided here by design.

## Learning-First Rules

- Write code yourself from these docs.
- Implement one milestone at a time.
- Add tests as you add features.
- Run security checks before deployment.

## Suggested Tech Stack (Beginner Friendly)

- Frontend: Next.js (App Router), TypeScript, Tailwind CSS
- Backend/API: Next.js Route Handlers or separate Node.js API
- Database: PostgreSQL + Prisma ORM
- Auth: NextAuth/Auth.js or custom JWT + secure session cookies
- File storage (optional): Cloudinary or S3-compatible storage

You can swap stack choices if you prefer.

## Documentation Map

- [Project Plan](docs/01-project-plan.md)
- [Repository Structure](docs/02-repository-structure.md)
- [Data Model Blueprint](docs/03-data-model-blueprint.md)
- [Feature Implementation Roadmap](docs/04-feature-roadmap.md)
- [Security Checklist](docs/05-security-checklist.md)
- [Placeholder Product Data (Open Source)](docs/06-placeholder-product-data.md)
- [Deployment Plan (GitHub vs Vercel)](docs/07-deployment-plan.md)

## Suggested Build Order

1. Create project scaffolding and database connection.
2. Build product schema and seed placeholder data.
3. Build public catalog pages.
4. Add cart and checkout.
5. Add user auth and verification.
6. Add admin panel and role-based access.
7. Add tests and harden security.
8. Deploy and monitor.

## Definition of Done (Learning Version)

- Users can browse products by category.
- Users can view product details with size/color options.
- Users can add items to cart and complete sandbox checkout.
- Users can sign up, verify email, login, and reset password.
- Admin can create/update/delete products safely.
- Security checklist in docs is implemented and validated.
