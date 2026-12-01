# JobsLagbe Node.js development plan

## Product scope and source basis

The workspace contains visual references for a bilingual Bangla/English JobsLagbe candidate directory, candidate profiles/CVs, employer browsing, the JobsLagbe logo, and brand colors purple `#4B2568` and orange `#F7941D`. One CV screenshot is duplicated. There is no existing application scaffold. The seven referenced DOCX/PDF files could not be inspected with the available read-only tools, so reconcile them before implementation if they include requirements not captured here.

Build a candidate and company directory with CV upload and company circular publishing. A circular is company-submitted circular content only: no separate job application workflow and no generic attachment feature. Company circular publication has two packages, each live for one month: **Standard Live — ৳100** and **Top/Featured — ৳500**. Top/featured circulars receive prominent placement during their paid period.

## Recommended architecture

Use a JavaScript modular monolith: React + Vite frontend, Node.js LTS + Express REST API, PostgreSQL with Prisma ORM. Keep frontend and backend in a single repository with `client/` and `server/` boundaries. Use server-side validation, role-based authorization, managed object storage for candidate CVs/profile photos, and a payment-provider adapter for package payments. Generate designed candidate CV PDFs from structured profile data; keep uploaded CV file as its own candidate feature.

## Delivery sequence

1. **Foundation and business rules** — Confirm hosting, payment provider and settlement/refund policy, exactly what “active profile” means, public/private profile fields, circular moderation/renewal rules, and how companies authorize corporate client logos. Scaffold React and Express, database migrations, environment configuration, logging, error handling, seed data, bilingual design tokens, and test/lint setup.
2. **Accounts and identity** — Implement employee/candidate, company, and admin roles with registration/login. Enforce one account per mobile number with a database unique constraint and normalized phone format; apply the constraint across all account roles. Add verification/recovery flow and authorization checks so account type cannot be bypassed. Include employee profile setup and company profile setup.
3. **Candidate directory and CVs** — Build the bilingual homepage and browse/search pages, category tiles, candidate cards, profile detail, structured profile editor, CV upload, and generated PDF CV. The Quick Filter must contain only salary range, experience level, and location. Candidate result ordering is creation date descending (newest first / LIFO). Add pagination and encode search/filter/sort state in URLs. Restrict and validate CV file type/size, secure storage, and protect private fields.
4. **Company registration and circulars** — Build company registration/profile, circular content editor, preview, moderation status, and publication history. Offer the two one-month packages: Standard Live at ৳100 and Top/Featured at ৳500. Track payment status, package, publication start/end timestamps, and expiration; only paid/approved circulars are live, and featured placement ends with its package. Expired circulars leave live listings. No application management, applicant inbox, or arbitrary company attachment upload in this scope. Admin can review/approve/reject circular content.
5. **Homepage and persistent actions** — Add homepage metrics for total account creations, total active profiles, total profile views, and total company count, with agreed definitions and appropriate aggregation/caching. Add a corporate-client logo strip using approved assets. Put a persistent floating action bar on every page with Login, Register Employee, Register Company, CV Upload, and Add Circular; make CV Upload the primary visual action. Adapt the bar for mobile so it remains usable and does not cover page content.
6. **Admin, hardening, and launch** — Provide admin controls for accounts, profile/circular moderation, category/location data, corporate client logos, payment/circular status, and metrics. Add audit events for sensitive changes, privacy/security review, responsive/accessibility checks, backups, deployment configuration, and operational instructions.

## Core data model

- `User`: role/status, normalized unique mobile number, authentication/verification data.
- `CandidateProfile`: searchable profile fields, salary amount/period/currency, experience, location, availability, visibility, created/updated timestamps.
- Supporting candidate records: `Experience`, `Education`, `Skill`, `Language`, `Certification`, `PortfolioItem`, `Award`, `Reference`; `CandidateCv` for upload metadata/storage key.
- `Company`: account owner, company details, logo, approval state.
- `Circular`: company, circular content, moderation/live state, publication timestamps, package and placement state. Store circular content as text/validated rich text; do not permit arbitrary attachments.
- `CircularPackage`/`Payment`: package code and fixed price (৳100/৳500), one-month duration, payment provider reference/status, payment and refund events. Use a server-controlled amount and validate payment callbacks; never trust browser-submitted prices.
- `Category`, `Location`, `SavedCandidate`, `ProfileView`, `AccountEvent`, `CorporateClientLogo`, and `AdminAuditEvent`.

Use database uniqueness for normalized mobile numbers. Define `active profile` explicitly (recommended: approved, visible candidate profile) and count profile views with a documented unique/session policy to reduce accidental refresh inflation.

## Main implementation areas

- `client/` — shared app shell, bilingual navigation, global floating action bar, homepage metrics/client logos, search and the three allowed filters, candidate cards/profile/CV views, employee/company registration, candidate dashboard, company dashboard, circular editor and package selection.
- `server/` — Express API, route modules, authentication and role middleware, validation, candidate search services, profile-view events, circular/package/payment services, admin services, and centralized errors.
- `server/prisma/schema.prisma` and seed/migration files — roles, unique mobile constraint, candidate/company/circular/package/payment entities, indexes for newest-first search, metrics and seeded categories/locations/demo profiles.
- Root configuration — scripts, `.env.example`, tests/lint, upload and storage configuration, setup/deployment documentation.

## Verification

- Unit-test mobile normalization and duplicate-account rejection across roles, circular pricing/duration/expiry, featured placement, filter validation, newest-first ordering, metric definitions, and CV metadata validation.
- Integration-test registration/login and role permissions, candidate/profile/CV flows, search with only salary/experience/location filters, stable pagination ordered by newest creation date, circular moderation/publication/expiry, and payment callback verification/idempotency.
- End-to-end test employee registration → profile/CV upload → homepage metric/profile view; company registration → circular selection/payment → approved live circular → expiry; verify the global action bar on each page and its mobile layout.
- Check bilingual content, responsive layouts against the supplied images, accessibility/keyboard behavior, empty/loading/error states, and non-overlapping floating actions.
- Run migrations against a clean database, seed records, test secure file storage and PDF output, and review privacy, payment, and upload security before release.

## Assumptions to confirm before implementation

- “Employee” means a candidate account; employee registration is the candidate registration path.
- “Circular content only” means a company submits circular body content without application tracking or arbitrary attached files.
- Standard Live costs ৳100 for one month; Top/Featured costs ৳500 for one month and gets more prominent placement. Confirm that Top is a distinct package, not a top-up, and confirm whether prices include taxes/fees.
- Payment gateway, refunds, manual bank/mobile-wallet verification, circular moderation-before-publication, and renewal behavior need confirmation. Payment amount and duration are server-authoritative.
- Mobile uniqueness applies globally across candidate, company, and admin accounts.
- Homepage metrics are public aggregate counts; confirm privacy/definitions for total account creation, active profile, profile views, and company count.
- Corporate-client logos require permission and approved logo assets. Job listings/applications remain out of scope.
