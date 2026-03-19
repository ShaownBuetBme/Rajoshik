# 02 - Repository Structure

Use this structure while coding:

```text
.
|-- app/
|   |-- (store)/
|   |   |-- men/
|   |   |-- women/
|   |   |-- children/
|   |   |-- product/[slug]/
|   |   |-- cart/
|   |   `-- checkout/
|   |-- (auth)/
|   |   |-- login/
|   |   |-- register/
|   |   |-- verify-email/
|   |   `-- forgot-password/
|   |-- (admin)/
|   |   |-- dashboard/
|   |   `-- products/
|   `-- api/
|       |-- auth/
|       |-- products/
|       |-- cart/
|       |-- checkout/
|       `-- admin/
|-- components/
|   |-- ui/
|   |-- product/
|   |-- cart/
|   `-- admin/
|-- lib/
|   |-- db/
|   |-- auth/
|   |-- validation/
|   `-- security/
|-- prisma/
|   |-- schema.prisma
|   `-- seed/
|-- tests/
|   |-- unit/
|   |-- integration/
|   `-- e2e/
|-- docs/
`-- README.md
```

## Folder Responsibilities

- app: routes, pages, and API handlers
- components: reusable UI modules
- lib: shared services (db, auth, validation)
- prisma: schema and seed data
- tests: quality and security regression tests
