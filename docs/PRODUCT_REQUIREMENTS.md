# Product Requirements — Universal Retail ERP

## Users and first market
Retail owner, manager, cashier, inventory operator, purchasing staff and read-only auditor. Start with single-store retailers; design safe multi-branch expansion.

## MVP modules
- Organization, stores, registers and role-based access.
- Product catalog: SKU, barcode, category, units, variants, cost, selling price and currency.
- Inventory ledger: receiving, sales, returns, adjustments, transfers and reorder levels.
- POS: barcode search, cart, discounts, cash tender, parked sale, receipt and refund reference.
- Purchasing: suppliers, purchase orders, goods receiving and supplier balances.
- Customer directory and optional customer balances.
- Cashbook: opening float, cash in/out, expenses, drawer close and variance.
- Reports: daily sales, gross margin estimate, stock valuation, low stock, purchases and expenses.
- Audit log, backup, restore, export and licensing.

## Cross-platform target
Responsive Web/PWA; Windows/macOS/Linux desktop; Android/iOS. Shared domain rules and API contracts. Offline sales must remain usable during connectivity loss and synchronize without duplicate transactions.

## Release 0.1 scope
Catalog + stock receiving + POS sale + stock deduction + audit trail + idempotency. The current repository contains an in-memory development implementation of this narrow slice only.

## Explicit exclusions until separately reviewed
Payroll, advanced accounting, manufacturing, marketplace/e-commerce, automated bank feeds, AI forecasting, prescription/controlled-drug pharmacy flows and jurisdiction-specific tax/fiscal certification.

## Acceptance gates
- Atomic sale and stock movement under concurrency.
- Duplicate retries do not duplicate sales.
- Tenant and branch isolation tests.
- Persistent database and migration/recovery tests.
- Offline queue and conflict-resolution tests.
- Backup restore on a clean installation.
- Accessibility, security, privacy and signed platform builds.
- Manual tests on supported Windows, Android, iOS and browser versions.
