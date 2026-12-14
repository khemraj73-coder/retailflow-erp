# RetailFlow ERP — Khemraj73-coder Product Suite

**Owner:** Khemraj Bhattarai · [@Khemraj73-coder](https://github.com/Khemraj73-coder) · [Khemraj73@gmail.com](mailto:Khemraj73@gmail.com)

This repository contains **RetailFlow ERP only** — a universal retail management product for grocery, fashion, electronics, hardware and other shops.

**Recondition House** is the separate commercial product maintained at [khemraj73-coder/Recondition-House](https://github.com/khemraj73-coder/Recondition-House). The earlier Recondition House code in this repository is a historical prototype, not the active product source.

The owner's **Shuvam Recondition House** remains a separate private, own-business application and is not the commercial product sold to other shops.

## Repository status

Active development. The repository has passing CI for the original RetailFlow MVP baseline, and Recondition House domain workflows are being added with automated tests. Neither product is production-ready.

Production blockers include persistent storage, authentication, tenant/branch isolation, server-side authorization, durable offline sync, backup/restore, complete user interfaces, platform packaging, security review and real-customer acceptance testing.

## RetailFlow MVP

- Product catalog, stock receipt and sale flow.
- Integer minor-unit money representation.
- In-process idempotency and stock ledger.
- Local HTTP API, browser demo and Node.js CI.

## Engineering rules

- Financial values use integer minor units and explicit ISO currency.
- All stock and money changes require traceable ledger entries.
- Production operations must be transactional and tenant-scoped.
- No real customer data, identity documents or production secrets in source control.
- Product-specific legal, tax and safety requirements must be reviewed for each launch country.

## Local development

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
npm test
```

RetailFlow local API and browser demo are documented in the original README history and app scripts. Recondition House currently exposes domain logic only; its production API and UI are still to be built.
