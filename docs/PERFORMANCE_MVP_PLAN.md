# RetailFlow ERP — MVP Performance & Data Architecture Plan

**Status:** Static source audit completed; profiling and implementation pending.  
**Branch:** `perf/mvp-dashboard-data-audit`  
**Architecture:** Node.js 22 workspace monorepo, lightweight static web demo, API package and domain package.

## 1. Preserve the correct product boundary

RetailFlow ERP is the universal retail product. Recondition House is a separate commercial product and the private Shuvam application is separate again. Keep the domain packages and product requirements distinct. Do not turn the current prototype into a misleading production system by polishing the demo before persistent storage, authentication and tenant isolation are implemented.

## 2. Source-audit findings

- The web demo is plain HTML/CSS/JavaScript and uses browser `fetch`; it has no large frontend framework.
- The web demo explicitly labels itself development-only and in-memory. It resets when the API restarts and must not receive real customer/business data.
- The static web server currently reads the requested asset from disk for each request; for a small demo this may be adequate, but repeated reads can be measured before introducing caching.
- The domain service uses Maps for products, sales and idempotency, and an array for stock movements. These are suitable for a small in-memory MVP but do not provide durable or multi-process persistence.
- Duplicate SKU detection scans existing products; this is acceptable at tiny scale but should become a repository/database uniqueness constraint in the persistent production design.
- Money uses integer minor units and currency codes. Preserve this exact arithmetic and all stock ledger/idempotency invariants.

## 3. Performance and product-readiness rules

1. Keep the demo intentionally small and clearly marked as in-memory only until persistent storage and security exist.
2. Do not add heavy frontend libraries to a small static form-based MVP.
3. Render only the necessary product and stock rows; introduce pagination or filtering only when dataset size justifies it.
4. Replace in-memory scans with indexed repository queries when the persistent database layer is designed and tested.
5. Use database transactions for stock receipts and sales; maintain idempotency and ledger atomicity.
6. Add tenant-aware authorization before any multi-shop caching or shared data access.
7. Avoid unbounded in-memory movement arrays, sales maps and idempotency records in long-running server processes.
8. Cache immutable static assets with correct content types and versioning only after verifying the local demo and production hosting requirements.
9. Keep API request sizes, validation and error responses bounded.
10. Preserve integer minor-unit money and explicit ISO currency across UI, API and storage.

## 4. Measurement plan

For the current MVP, record:

- Static page cold/warm load and asset request count.
- API p50/p95 for product creation, stock receipt, product listing and sale completion.
- Heap growth after repeated product/receipt/sale operations.
- Domain operation time at 100, 1,000 and 10,000 synthetic products/movements.
- Server memory and restart behavior, explicitly documenting that in-memory data resets.

For the future persistent system, measure database query plans, transaction contention, tenant isolation and durable backup/restore separately.

## 5. Proposed acceptance gates

These are goals to measure, not current measured results:

- Demo remains lightweight and clearly labelled as non-production.
- No unbounded memory growth in the in-memory prototype; define retention limits if long-lived use is intended.
- Product, stock and sales invariants and idempotency remain correct.
- Production readiness requires persistent storage, authentication, tenant/branch authorization, durable offline strategy, backup/restore and security review before real data is accepted.
- No cross-product mixing with Recondition House or Shuvam.

## 6. Safe implementation sequence

1. Capture baseline browser/API/domain performance with synthetic data.
2. Keep the demo UI simple; optimize only measured load/render bottlenecks.
3. Design a persistent repository and transaction model as a separate milestone before production use.
4. Add uniqueness constraints and indexes with tests when storage is introduced.
5. Add bounded pagination and filtering to the UI when supported by the API.
6. Run all Node tests, API tests, integration tests and security checks.
7. Do not call the product production-ready until the README blockers are satisfied.

## 7. Non-goals

- No premature framework rewrite or Rust conversion.
- No real business data in the in-memory demo.
- No removal of integer minor-unit accounting, ledger traceability or idempotency.
- No claims of production readiness or measured speed gains without evidence.
