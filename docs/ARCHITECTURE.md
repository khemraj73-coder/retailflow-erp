# Architecture — RetailFlow ERP

## Current implementation
- Node.js 22 ESM monorepo using npm workspaces.
- `packages/domain`: framework-independent RetailFlow retail domain service.
- `packages/recondition-house-domain`: Recondition House vehicle, helmet, staff, attendance and payroll rules.
- `apps/api`: Node built-in HTTP server for local development.
- `apps/web`: lightweight RetailFlow browser demo.
- `apps/recondition-house`: browser-only Recondition House preview backed by local storage.
- Node built-in test runner; GitHub Actions CI.

The current services are intentionally in-memory and are not suitable for production or real customer data.

## Target architecture
- Web: Next.js / PWA.
- Mobile: React Native + Expo for Android and iOS.
- Desktop: Tauri for Windows, macOS and Linux.
- API: NestJS or equivalent typed service layer after an implementation spike.
- Authoritative database: PostgreSQL with migrations.
- Local stores: SQLite on mobile/desktop, IndexedDB on web.
- Background processing only when a concrete need exists.

## Domain boundaries
Identity and tenancy, Catalog, Pricing, Inventory, Sales, Purchasing, Parties, Cashbook, Reporting, Audit, Licensing and Sync.

## Invariants
- Money is integer minor units plus ISO currency code.
- Stock ledger is the source of truth; balances are derived.
- Sale completion, sale lines, stock movements, payment/cash movement and audit event must commit atomically in persistent storage.
- Returns/voids are compensating transactions; posted history is not silently edited.
- Mutations and sync commands carry idempotency keys.
- UTC audit timestamps; business date and store timezone recorded separately.

## Offline synchronization target
Client transaction and outbox command are written atomically. Server validates tenant/role, command version and idempotency. Conflicts never silently overwrite financial or stock records. Revocation and lost-device recovery are required.

## Security
Server-side tenant/object authorization, TLS, encrypted backups, OS secure storage, vetted identity, token rotation, rate limits, dependency scanning and redacted logs. No secrets in source or client bundles.
