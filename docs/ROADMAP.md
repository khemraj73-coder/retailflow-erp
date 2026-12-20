# Roadmap

## Phase 0 — Foundation
- [x] Dedicated repository and initial project structure.
- [x] Domain rules for products, stock receipt and sale.
- [x] Idempotency protection in the development service.
- [x] API and browser demo.
- [x] Automated domain/API tests and CI workflow.
- [x] Confirm CI green on GitHub Actions (CI run 49221596715 passed on `main`).
- [x] Recondition House domain workflows for vehicles, helmets, staff, attendance and payroll drafts.
- [x] Recondition House browser preview (local demo only).

## Phase 1 — Persistent MVP
- [ ] Select and implement PostgreSQL schema and migrations.
- [ ] Authentication, organization setup and tenant isolation.
- [ ] Persist catalog, stock ledger, sales and audit events.
- [ ] Transactional sale and concurrency tests.
- [ ] Product CSV import and barcode support.

## Phase 2 — Shop operations
- [ ] Returns/refunds, discounts and parked sales.
- [ ] Suppliers, purchasing and receiving.
- [ ] Customers and optional balances.
- [ ] Cashbook, expenses and daily reconciliation.
- [ ] Reports and exports.

## Phase 3 — Offline and cross-platform
- [ ] Durable local database and outbox.
- [ ] Conflict-aware synchronization and device revocation.
- [ ] PWA, Windows/macOS/Linux desktop builds.
- [ ] Android/iOS builds and camera barcode scanning.
- [ ] Accessibility and localization (Nepali, Bikram Sambat, currencies).

## Phase 4 — Commercial readiness
- [ ] Backup/restore drills, penetration/security review.
- [ ] Privacy policy, terms, support and incident response.
- [ ] Signed reproducible builds and software bill of materials.
- [ ] Pilot with diverse shops; validate pricing and support costs.
- [ ] Jurisdiction-specific tax/fiscal review before any compliance claims.

No phase is complete based on source files alone. Automated tests, real-device acceptance and documented release gates are required.
