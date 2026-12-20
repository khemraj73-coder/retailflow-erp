# Recondition House

**A Khemraj73-coder product** · Owner: Khemraj Bhattarai · Contact: Khemraj73@gmail.com

Recondition House is a commercial, multi-tenant business-management platform for second-hand motorcycle and scooter dealers, helmet shops and mixed recondition businesses. It is a separate product from the owner's private Shuvam Recondition House installation.

## Product scope

### Vehicle trading
- Motorcycle and scooter acquisition, seller/source records and purchase cost.
- Chassis, engine and registration identifiers with duplicate detection.
- Make, model, year, colour, condition, documents and inspection checklist.
- Repair/workshop expense tracking and per-vehicle cost basis.
- Asking price, reservation, buyer, sale invoice, payment and due balance.
- Per-vehicle realized profit and complete acquisition-to-sale history.

### Helmet business
- Helmet SKU, brand/model, size, colour and safety certification fields.
- Quantity-based stock receipts, adjustments and low-stock alerts.
- Counter sales, discount control, returns and stock movement history.
- Per-SKU cost, selling price and margin.

### Staff and workshop operations
- Staff directory, employee code, branch, job role and active/inactive status.
- Roles such as owner/admin, manager, sales, cashier, mechanic, storekeeper and accountant.
- Attendance: present, absent, leave, half-day and off.
- Shift/roster planning, leave approval and mechanic job assignment (planned).
- Monthly payroll drafts, bonuses, deductions and salary payment records (payment workflow planned).
- Permissions, audit history and approval thresholds (production requirements).

### Business operations
- Customer/seller/supplier profiles and ledgers.
- Cashbook, expenses, purchase payments and split customer payments.
- Sales invoices, returns, warranty and consignment settlements.
- Branch-wise dashboard, stock valuation, daily sales and profit/loss.
- Nepali/English, NPR/QAR, BS/AD date support and configurable tax rules.
- Offline-first workflow, encrypted backup/restore and optional cloud sync.
- Web, Windows, macOS, Linux, Android and iOS targets.

## Current prototype

Domain package: `@recondition-house/domain`

- Motorcycle and scooter asset acquisition.
- Unique chassis, engine, registration and serial checks.
- Repair expense accumulation and individual asset sale.
- Helmet quantity stock and idempotent counter sale.
- Staff directory, status, attendance and monthly payroll draft.
- Per-asset ledger and gross profit calculations.

Browser preview: `apps/recondition-house` (`npm run dev:recondition-house`)

- Dashboard, vehicle register, helmet stock, staff directory, attendance and payroll draft screens.
- Demo records are stored in the browser only; there is no login, server database, encryption, backup or multi-user access.

This is still an in-memory development prototype. It is not ready for real business data: persistent database, authentication, tenant isolation, full staff permissions, documents, invoicing, payment allocation, backup/restore, production user interface, platform installers and security testing remain required.

## Product boundaries

- **Shuvam Recondition House:** private application for Khemraj's own motorcycle business; not licensed or sold as the commercial product.
- **Recondition House:** separate commercial product for other recondition and second-hand businesses.
- **Pasal Khata:** Nepali general-shop ledger product.
- **RetailFlow ERP:** broad quantity-based retail platform.

## Branding

Product name: **Recondition House**  
Brand: **Khemraj73-coder**  
Owner: **Khemraj Bhattarai**  
Email: **Khemraj73@gmail.com**

No claim is made that the software verifies legal ownership, vehicle roadworthiness, tax compliance or regulatory certification. These workflows require local legal and professional review before production release.
