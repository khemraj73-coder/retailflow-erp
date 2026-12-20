# Changelog

All notable changes to this repository are documented here. Versions follow [Semantic Versioning](https://semver.org/) and entries use [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) sections.

## [0.2.0] - 2026-12-20

### Added
- Recondition House domain workflows for motorcycle/scooter acquisition, repair costs and sales; helmet stock and counter sales; staff directory, attendance and monthly payroll drafts, with automated tests.
- Recondition House browser preview (`apps/recondition-house`) with dashboard, vehicle, helmet, staff, attendance and payroll screens.
- API integration test for the product, stock receipt and idempotent sale flow.
- `package-lock.json` for reproducible npm workspace installs.

### Fixed
- API CORS now accepts the documented `http://127.0.0.1:4173` browser demo origin in addition to `http://localhost:4173`.
- Recondition House sales reject an idempotency key reused with a different payload instead of silently replaying the earlier sale.
- Helmet stock receipts reject quantity and amount overflow.
- Attendance rejects impossible calendar dates and payroll rejects invalid months.
- The Recondition House preview recovers from partial or corrupt saved demo state.

[0.2.0]: https://github.com/khemraj73-coder/retailflow-erp/releases/tag/v0.2.0
