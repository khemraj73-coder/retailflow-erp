# Recondition House — Web Preview

**Brand:** Khemraj73-coder · **Owner:** Khemraj Bhattarai · **Contact:** Khemraj73@gmail.com

## Run locally

Requirements: Node.js 22+ and npm 10+.

From the repository root:

```bash
npm install
npm run dev:recondition-house
```

Open http://127.0.0.1:4180.

## Preview features
- Dashboard with vehicle, helmet, staff and demo-profit totals.
- Motorcycle and scooter purchase register.
- Helmet SKU stock receiving and simple counter-sale demo.
- Staff directory and daily attendance.
- Monthly payroll drafts (calculation only; no payment or statutory tax).
- Responsive desktop/mobile layout and Khemraj73-coder branding.

## Important limitations
This is a browser-only prototype. It stores demo records in the browser's local storage. There is no server database, user login, access control, encrypted backup, multi-device sync or audit-grade accounting. Do not enter real customer, seller, vehicle-document or employee information. The preview's "mark sold" and "sell 1" controls are demonstrators, not legally valid invoices or payment records.

The tested business rules live in `packages/recondition-house-domain`. See [the product specification](../../docs/RECONDITION_HOUSE.md) and [commercial release checklist](https://github.com/khemraj73-coder/retailflow-erp/issues/2).
