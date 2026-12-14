# ReTrade Manager — used-goods business edition

**Product family:** RetailFlow · **Owner:** Khemraj Bhattarai · **Status:** domain prototype

ReTrade Manager is a specialist business-management product for independent second-hand motorcycle, scooter, mobile, laptop, electronics, furniture and general used-goods shops. It is designed around individually tracked assets rather than only quantity-based retail stock.

## Target customers
- Reconditioned motorcycle and scooter dealers.
- Used mobile, laptop and electronics shops.
- Second-hand furniture and appliance stores.
- General pre-owned goods and consignment shops.

## Core lifecycle
1. Acquire an individual item and record seller/source, purchase price, date and proof/reference.
2. Assign identifiers where relevant: chassis, engine, registration, IMEI, serial number, barcode or QR.
3. Record condition, photos, accessories, inspection checklist and ownership documents.
4. Track workshop jobs, parts, labour and other refurbishment expenses.
5. Set asking price and calculate total landed/refurbished cost and expected margin.
6. Reserve an item, record buyer details and complete sale with invoice/payment allocation.
7. Calculate realized gross profit per item and aggregate performance.
8. Retain a traceable item and financial movement history.

## Required modules for commercial release
- Multi-business tenancy, branches, staff roles and permissions.
- Purchase/acquisition and seller KYC/document checklist appropriate to local law.
- Unique asset register and duplicate identifier detection.
- Inspection, condition grading, photos and document attachments.
- Workshop job cards, parts, labour, outsourced work and repair approval.
- Pricing, discount controls, reservation and buyer follow-up.
- Sales invoices, split payments, due balances, returns and warranty records.
- Consignment agreements, commission and owner settlement.
- Cashbook, expenses, supplier/customer ledgers and profit reports.
- Nepali/English UI, NPR/QAR currencies, BS/AD dates, tax configuration by jurisdiction.
- Offline-first operation, encrypted backup/restore, audit log and sync conflict resolution.
- Web, Windows, macOS, Linux, Android and iOS delivery; signed installers and app-store compliance.

## MVP domain prototype in this repository
The `@retailflow/retrade-domain` package currently demonstrates:
- Individually tracked used items with category and serial/IMEI/chassis uniqueness checks.
- Acquisition cost and currency.
- Repair-cost accumulation before sale.
- Single-item sale, idempotent retry protection and sold-state enforcement.
- Per-item ledger and realized gross profit calculation.

This package is a development foundation, not a customer-ready product. It currently uses in-memory state and has no authentication, database persistence, document storage, invoicing, payments, legal KYC workflow or platform installers. Do not use it for real customer records yet.

## Product separation
Shuvam Recondition House remains the owner's private, own-business application. ReTrade Manager is the separate commercial product intended for other businesses. RetailFlow ERP remains the broad general-retail platform; ReTrade adds asset-centric second-hand workflows that ordinary quantity-based inventory does not cover.

## Commercial and legal safeguards
- No claim of ownership verification, roadworthiness, tax compliance or legal transfer compliance without jurisdiction-specific professional review.
- Collect only necessary seller/buyer data and protect identity documents.
- Keep acquisition, repair, sale and settlement history append-only; corrections should use reversal/adjustment records.
- Production storage must enforce tenant isolation and transactional consistency.
