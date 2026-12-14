# RetailFlow ERP — Universal Retail ERP

**Owner:** Khemraj Bhattarai · [@Khemraj73-coder](https://github.com/Khemraj73-coder)  
**Status:** Active development · MVP foundation  
**Platforms (product target):** Web, Windows, macOS, Linux, Android and iOS

RetailFlow ERP is a multi-platform, offline-capable retail operations platform for independent shops and growing retailers: grocery/kirana, wholesale, fashion, mobile/electronics, hardware, stationery and general retail.

> This repository currently contains an executable MVP foundation and domain tests. It is **not production-ready**: authentication, persistent database, tenant isolation, durable offline sync, backup/restore, platform packaging, security review and real-device acceptance are release blockers.

## Current MVP foundation

- Framework-independent retail domain logic.
- Integer minor-unit money representation.
- Product catalog and stock receiving.
- Sale completion with stock deduction, immutable sale record and idempotency protection.
- Minimal local-development HTTP API and browser demo.
- Automated Node.js tests and GitHub Actions CI.

## Quick start

Requirements: Node.js 22 or newer, npm 10 or newer.

```bash
npm install
npm test
npm run dev:api
```

Open `http://localhost:4173` for the local demo after starting the API in a second terminal:

```bash
npm run dev:web
```

API: `http://localhost:3000`  
Health: `GET /health`

## Repository structure

- `apps/api` — local-development HTTP API.
- `apps/web` — browser demo client.
- `packages/domain` — business rules and in-memory application service.
- `docs` — requirements, architecture, roadmap and security baseline.

## Non-negotiable engineering rules

- Money is integer minor units with an explicit ISO currency code.
- Stock is changed only through ledger movements.
- Sale, sale lines, stock deduction and idempotency record are applied atomically within the current process.
- Never silently overwrite financial or stock history; use compensating transactions.
- Every server request must eventually enforce organization/branch authorization.
- No real customer data, secrets, payment-card data or production credentials in this repository.
- No claims of tax, pharmacy, fiscal-device or accounting compliance without jurisdiction-specific review.

## Roadmap

1. MVP domain + API + browser demo (current foundation).
2. Persistent database, migrations, authentication and tenant isolation.
3. Returns, purchasing, supplier/customer ledgers, cashbook and reports.
4. Durable offline-first clients and conflict-aware synchronization.
5. Windows/macOS/Linux desktop and Android/iOS builds.
6. Backup/restore drills, security testing, signed releases and pilot operations.

See [Product Requirements](docs/PRODUCT_REQUIREMENTS.md), [Architecture](docs/ARCHITECTURE.md), [Roadmap](docs/ROADMAP.md) and [Security](docs/SECURITY.md).

## Contact

[Khemraj73@gmail.com](mailto:Khemraj73@gmail.com) · [GitHub](https://github.com/Khemraj73-coder)
