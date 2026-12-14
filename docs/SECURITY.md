# Security Baseline

## Data classification
Customer identities, contact details, transaction history, inventory and financial records are confidential. Credentials, signing keys, recovery keys and provider secrets are restricted.

## Required before production
- Authentication and server-enforced organization/branch/object authorization.
- TLS and encryption at rest, including backups.
- Passwords via vetted identity provider or Argon2id.
- Short-lived access tokens, rotating refresh tokens and revocation.
- Rate limiting, schema validation and parameterized database queries.
- Audit permission changes, exports, restores, voids and stock/cash adjustments.
- Redact PII and financial payloads from logs.
- Dependency scanning, SBOM and signed releases.
- Tested backup restoration and migration recovery.
- No real customer data or secrets in repository, fixtures or screenshots.

## Current limitations
The MVP API is unauthenticated, has no tenant isolation, uses in-memory data and binds only to localhost. It is for local development demonstrations only. Do not expose it to the public internet or use real customer data.

## Incident response
Maintain a private security contact, severity rubric, credential rotation checklist, customer notification procedure and post-incident review.
