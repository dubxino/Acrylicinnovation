# Acrylic Innovations Corporate Website — Project Specification

## Document status

- Phase: 0 — Requirements and sitemap
- Status: Proposed for approval
- Company: Acrylic Innovations Glass & Plastic Engraving LLC
- Market: United Arab Emirates
- Scope: Public corporate marketing website and secure enquiry workflow

This document is the implementation baseline. No application code, infrastructure, database resources, or external service configuration should be created until this specification is approved.

## 1. Project requirements

### 1.1 Objectives

The website must:

1. Present Acrylic Innovations as a professional UAE fabrication company.
2. Explain what the company manufactures and which commercial needs it serves.
3. Make the seven approved services easy to discover and understand.
4. Show project work through a scalable gallery structure without inventing client work.
5. Generate qualified enquiries through a clear, accessible quotation form.
6. provide a technically sound foundation for search visibility, performance, accessibility, and future content updates.

### 1.2 Approved services

1. Acrylic Display Manufacturing
2. Signage Solutions
3. Exhibition Displays and Stands
4. Acrylic Bending and Moulding
5. Joinery Works
6. Promotional Items
7. Maintenance Services

These names are canonical and will be used in navigation, page headings, form options, metadata, and structured data.

### 1.3 Primary audiences

- UAE businesses seeking custom acrylic or display fabrication
- Retail and commercial-space teams
- Exhibition and event teams
- Interior, fit-out, and design professionals
- Marketing and procurement teams sourcing signage or promotional items
- Existing customers needing maintenance

Audience descriptions are working assumptions and must not be presented as proven customer segments or named client relationships.

### 1.4 Calls to action

Primary:

- Request a Quote
- Send an Enquiry

Secondary:

- Discuss Your Project
- View Our Services
- Call Us
- WhatsApp Us

Call and WhatsApp actions remain hidden or clearly unavailable until confirmed contact details are supplied.

### 1.5 Functional scope

- Responsive header, footer, desktop navigation, and accessible mobile navigation
- Text-based logo fallback that preserves dimensions for later image-logo replacement
- Static company, service, industry, and project-placeholder content
- Seven public top-level pages
- Seven SEO-focused service detail routes generated from typed service data
- Accessible project category filters with useful non-JavaScript content
- Enquiry form with client- and server-side validation
- Server-only Appwrite TablesDB persistence
- Appwrite Function invocation for enquiry email processing
- Internal notification and customer acknowledgement through Resend
- Thank-you redirect containing a safe enquiry reference
- Metadata, canonical URLs, sitemap, robots directives, social metadata, and verified structured data
- Error, loading, not-found, and health-check behavior
- Automated unit, integration, and end-to-end tests
- Deployment documentation and launch checklist

### 1.6 Technical requirements

- Next.js App Router
- TypeScript in strict mode
- Tailwind CSS
- Motion for React, isolated to small Client Components
- React Hook Form with Zod
- Appwrite server SDK and current TablesDB model
- Appwrite Functions
- Resend
- Server Components by default
- Vercel or Appwrite Sites as the eventual deployment target; final choice is required before the deployment phase

### 1.7 Out of scope

- Authentication or user accounts
- Customer dashboards
- E-commerce, payment, or ordering
- Admin panel or content-management system
- Live chat
- File uploads in the first release
- Fabricated clients, testimonials, project claims, statistics, machinery, capacity, awards, certifications, warranties, or response-time promises
- Analytics or advertising tags unless separately approved with an appropriate consent approach

## 2. Sitemap

```text
/
├── /about
├── /services
│   ├── /services/acrylic-display-manufacturing
│   ├── /services/signage-solutions
│   ├── /services/exhibition-displays
│   ├── /services/acrylic-bending-moulding
│   ├── /services/joinery-works
│   ├── /services/promotional-items
│   └── /services/maintenance-services
├── /projects
├── /contact
├── /privacy-policy
└── /thank-you
```

Supporting technical routes:

- `/api/enquiries` — accepts validated enquiry submissions
- `/health` — deployment health check
- `/sitemap.xml`
- `/robots.txt`
- Open Graph image route or static asset
- Framework-provided not-found and error states

The Thank You page must be excluded from search indexing. The API and health routes are not marketing pages and must not appear in the sitemap.

## 3. Page-by-page content structure

### 3.1 Home

Purpose: communicate the offer quickly and lead visitors to services or a quotation.

1. Header and primary navigation
2. Hero
   - H1: “Precision Fabrication. Innovative Acrylic Solutions.”
   - Approved supporting direction from the brief
   - “Explore Our Services” and “Request a Quote” actions
   - Neutral visual placeholder until approved imagery is supplied
3. Company introduction
4. Seven-service overview
5. Capabilities overview using only verified, non-machinery-specific language
6. Industries served
7. Featured project placeholders
8. Working process with qualitative steps and no invented timelines
9. Quality commitment without unsupported certification claims
10. Enquiry call to action
11. Footer

### 3.2 About Us

Purpose: establish credibility without unsupported claims.

1. Introductory hero and single H1
2. Company overview
3. Mission
4. Vision
5. Manufacturing approach
6. Quality commitment
7. Industries served
8. Why choose Acrylic Innovations
9. Contact call to action

Mission, vision, founding history, and differentiators require client approval before publication.

### 3.3 Services

Purpose: provide a searchable overview of all offerings.

1. Hero and service positioning
2. Seven-service grid/list
3. Cross-service capability statement
4. Project-planning call to action
5. Links to relevant projects and contact

### 3.4 Individual service pages

Each typed service record generates one route containing:

1. Breadcrumbs
2. Unique H1 and introduction
3. Service overview
4. Key capabilities
5. Common applications
6. Suitable industries
7. Related project placeholders
8. Links to related services
9. Request-a-quote call to action
10. Unique metadata, breadcrumb data, and Service structured data

No service page may imply access to specific equipment, materials, standards, delivery coverage, or guarantees unless confirmed.

### 3.5 Projects / Gallery

Purpose: provide a credible portfolio structure that can accept real work later.

1. Hero and gallery introduction
2. Accessible category controls:
   - Acrylic Displays
   - Signage
   - Exhibitions
   - Engraving
   - Joinery
   - Promotional Products
3. Project cards using “Project 01,” “Project 02,” etc., visibly marked as content placeholders
4. Useful complete list when JavaScript is unavailable
5. Enquiry call to action

The first release does not require modals or project detail routes, but the content model must allow detail routes later.

### 3.6 Contact Us

1. Hero and contact introduction
2. Confirmed company contact details only
3. Enquiry form
4. WhatsApp and phone actions when values exist
5. Map/address placeholder
6. Operating-hours placeholder
7. Privacy consent notice and Privacy Policy link

Enquiry fields:

- Full name
- Company name
- Email
- Phone number
- Required service
- Project location
- Project description
- Privacy consent
- Hidden honeypot
- Source page, captured automatically

### 3.7 Privacy Policy

The policy must describe, in plain language:

- Data collected through the enquiry form
- Why it is collected
- Appwrite and Resend processing
- Retention approach
- Security and sharing principles
- Contact method for privacy requests
- Effective date

Final legal wording, retention period, and controller contact require owner or legal approval.

### 3.8 Thank You

1. Confirmation heading
2. Safe enquiry reference when available
3. No unapproved response-time promise
4. Links to Home, Services, and Projects
5. `noindex` search directive

### 3.9 System pages

- Loading: brief and non-blocking
- Error: generic recovery message without internal details
- Not found: useful links to core pages
- Health check: minimal machine-readable response with no secrets

## 4. Component inventory

### 4.1 Layout

- Header
- Footer
- Desktop navigation
- Mobile navigation
- Site logo with configured image mode and fixed-size text fallback
- Skip-to-content link
- Main container

### 4.2 Shared interface

- Button/link variants
- Section heading
- Breadcrumbs
- Service card
- Project card
- Category filter
- Empty/placeholder state
- Contact action group
- Form field, select, textarea, checkbox, and error summary
- Submission status message

### 4.3 Content sections

- Hero
- Company introduction
- Services grid
- Capabilities
- Industries
- Featured projects
- Work process
- Quality commitment
- Contact call to action
- Service overview
- Related services/projects
- Map placeholder

### 4.4 Animation

- Fade In
- Stagger Container
- Stagger Item
- Image Reveal
- Section Reveal
- Mobile Menu Transition
- Reduced-motion handling

Animations will be optional enhancement layers and must not hide essential content when JavaScript is unavailable.

### 4.5 SEO and structured data

- Organization schema
- LocalBusiness schema
- Service schema
- Breadcrumb schema
- WebSite schema

Schema components must omit unknown or unverified values.

### 4.6 Data and server modules

- Site configuration
- Navigation configuration
- Typed service data
- Typed project placeholder data
- Enquiry Zod schema
- Server-only environment validation
- Server-only Appwrite client
- Enquiry repository
- Rate limiter
- Safe logging helper
- HTML escaping/email templates
- Enquiry API route
- Appwrite email function

## 5. Enquiry data flow

```text
Visitor
  → accessible enquiry form
  → POST /api/enquiries
  → content-type and payload-size checks
  → Zod validation, trimming, normalization
  → honeypot, duplicate, and rate-limit checks
  → server-only Appwrite TablesDB client
  → create row in acrylic_innovations / enquiries
  → return a safe reference after persistence succeeds
  → invoke send-enquiry-email Appwrite Function asynchronously
      → read row by ID
      → skip if already sent
      → escape user content
      → send fixed-recipient internal notification through Resend
      → send customer acknowledgement
      → update emailStatus to sent or failed
  → redirect visitor to /thank-you?ref=<safe-reference>
```

Required enquiry state:

- `status`: `new`, `contacted`, `closed`, or `spam`
- `emailStatus`: `pending`, `sent`, or `failed`

Security rules:

- The browser never writes directly to Appwrite.
- Appwrite, Resend, and anti-spam secrets remain server-side.
- Email recipients and subject formats are server-controlled.
- Raw IP addresses are not stored; an IP-derived rate-limit key or salted hash may be used when necessary.
- Public responses never expose Appwrite objects, stack traces, or internal exceptions.
- Logs must not contain secrets, full messages, or unnecessary personal data.
- Persisting an enquiry is the success boundary; an email failure must be recorded for retry/operations and must not erase the enquiry.

The exact rate-limit storage mechanism will be selected during implementation based on the chosen hosting platform. In-memory-only limiting is not considered sufficient for a multi-instance production deployment.

## 6. SEO plan

### 6.1 Technical SEO

- Global `metadataBase` from the configured production URL
- Title template: `%s | Acrylic Innovations UAE`
- Unique title and description for every indexable page
- Canonical URL for each page
- Open Graph and Twitter metadata
- Branded favicon, manifest, and social image when approved assets exist
- Generated sitemap and robots directives
- One clear H1 per page and logical headings
- Descriptive alt text for meaningful images; empty alt text for decorative images
- Natural internal links among services, projects, about, and contact

### 6.2 Structured data

- WebSite and Organization globally
- LocalBusiness only with confirmed location/contact fields
- Service on individual service pages
- BreadcrumbList on nested pages

No ratings, pricing, opening hours, coordinates, certifications, or social profiles will be emitted unless verified.

### 6.3 Content targets

Copy may naturally address:

- Acrylic fabrication UAE
- Acrylic display manufacturer Dubai
- Acrylic laser cutting Dubai
- Acrylic engraving UAE
- Custom acrylic displays Dubai
- Signage company Dubai
- Exhibition display fabrication UAE
- Acrylic bending and moulding Dubai
- Custom promotional acrylic products

These phrases guide useful copy; they are not a requirement to repeat keywords or assert capabilities that have not been confirmed.

## 7. Accessibility requirements

Target: WCAG 2.2 Level AA for the implemented scope.

- Semantic header, navigation, main, section, form, and footer landmarks
- Skip-to-content link
- Logical heading hierarchy and one H1 per page
- Full keyboard operation for navigation, filters, and form
- Visible, high-contrast focus indicators
- Accessible mobile menu state, focus behavior, and escape-to-close
- Sufficient color contrast in all states
- Explicit form labels, instructions, required indicators, and field errors
- Error summary and status updates announced with appropriate live regions
- No reliance on color alone
- Meaningful link and button labels
- Touch targets sized for reliable mobile use
- Reduced-motion preference respected; content remains available without animation
- Responsive layouts usable at high zoom and narrow widths
- Descriptive image alternatives
- Core content and project listing remain useful without JavaScript
- Accessibility lint errors must be resolved rather than suppressed

## 8. Performance requirements

Targets are assessed on representative mobile and desktop production builds:

- Core Web Vitals target: “Good” where field conditions permit
- Lighthouse performance target: at least 90 for key public pages under the agreed test profile
- Lighthouse accessibility, best-practices, and SEO targets: at least 95
- No avoidable layout shift from logos, images, fonts, or forms
- Use `next/image` with explicit dimensions, responsive sizing, and modern formats
- Use `next/font` or system fonts without render-blocking third-party font requests
- Lazy-load below-the-fold media
- No autoplay video in the initial release
- Server Components by default and minimal client-side JavaScript
- Motion isolated to small components and based primarily on opacity/transform
- No scroll hijacking or heavy mobile parallax
- No unnecessary third-party scripts
- Compress and size approved project imagery before publication
- Cache static content and assets using framework/platform defaults unless measurements justify changes

Performance will be measured after representative real images are available; placeholder-only scores are not final launch evidence.

## 9. Implementation phases

Work must proceed in this order, with explicit approval or instruction before advancing:

0. Requirements and sitemap — this specification
1. Project initialization — application architecture and placeholder routes
2. Configuration and content data — typed site, navigation, services, and placeholder content
3. Design system and homepage
4. Inner pages and dynamic service routes
5. Appwrite TablesDB integration
6. Enquiry form
7. Appwrite email function and Resend templates
8. Technical SEO
9. Restrained animation system
10. Performance and accessibility pass
11. Security and anti-spam hardening
12. Automated tests
13. Deployment preparation and production release
14. Final logo replacement when the approved asset is available

For every implementation phase:

1. Inspect the existing repository.
2. State the intended change.
3. Preserve completed functionality.
4. Avoid unrelated features.
5. Run TypeScript checks, ESLint, and relevant tests.
6. Report created/modified files, assumptions, and unresolved placeholders.
7. Do not continue automatically to the next phase.

## 10. Acceptance criteria

### 10.1 Content and navigation

- All approved pages and seven service routes exist and are reachable.
- The seven canonical service names are used consistently.
- Every page has one clear H1 and useful, non-placeholder navigation.
- Unknown facts remain omitted or visibly marked for client completion.
- No invented claims, clients, project histories, statistics, certifications, or contact data appear.

### 10.2 Responsive design and interaction

- Key pages work at common mobile, tablet, laptop, and wide-desktop widths.
- Header and mobile menu are keyboard and touch operable.
- Layout remains usable at 200% zoom and on narrow screens.
- Animations are restrained, do not delay content, and respect reduced motion.
- The logo can switch from text fallback to a configured image without changing header layout.

### 10.3 Enquiries

- Valid submissions are validated server-side and saved to Appwrite.
- Invalid, oversized, honeypot, duplicate, and rate-limited submissions receive safe responses.
- The browser never receives server secrets or raw provider errors.
- Successful persistence produces a safe reference and Thank You redirect.
- Email processing uses fixed recipients, escapes user content, avoids duplicate sends, and records sent/failed state.
- Automated tests mock Appwrite and Resend and never send production email.

### 10.4 SEO

- Indexable pages have unique metadata and canonical URLs.
- Sitemap, robots, manifest, and social metadata return correctly.
- Thank You is not indexable.
- Structured data validates and contains verified information only.
- Internal links connect related services, projects, company information, and contact actions.

### 10.5 Accessibility and performance

- No unresolved high-impact automated accessibility issues remain.
- A keyboard-only user can navigate and submit the form.
- Form errors and submission states are programmatically announced.
- Images have dimensions and appropriate alternatives.
- Production build meets the agreed Lighthouse targets under the recorded test profile, or exceptions are documented with corrective actions.

### 10.6 Quality and deployment

- TypeScript, lint, relevant unit/integration tests, and end-to-end tests pass.
- Production build succeeds.
- Environment secrets are absent from version control and client bundles.
- Health check responds without exposing infrastructure details.
- Production domain, Appwrite platform hostname, Resend domain authentication, sitemap, canonicals, and enquiry flow are verified after deployment.
- A rollback checklist and a complete launch-placeholder list are delivered.

## Assumptions

1. The public brand name may be shortened to “Acrylic Innovations” while the legal name is retained in appropriate footer, contact, and structured-data contexts.
2. Dubai and UAE are the intended search market based on the supplied brief, but a precise address and service coverage have not been confirmed.
3. English is the only language in the first release.
4. The company owns or will obtain rights to all supplied logos, project images, and copy.
5. The enquiry acknowledgement confirms receipt only and makes no response-time commitment.
6. Project filters are a progressive enhancement over a complete static list.
7. Appwrite Cloud and Resend accounts, permissions, domain verification, and production credentials will be supplied before their implementation phases.
8. A privacy policy will receive business/legal approval before launch.

## Unresolved client placeholders

The following must be confirmed before production launch:

- Final logo, logo dimensions, favicon, and brand guidelines
- Approved accent color and typography preferences
- Production domain and preferred `www`/apex canonical form
- Company email address
- Phone number
- WhatsApp number
- Full address and map destination
- Operating hours
- Social profile URLs
- Approved company overview, mission, vision, founding details, and differentiators
- Confirmed materials, processes, applications, industries, and geographic service coverage
- Project images, categories, captions, alt text, and permission to publish
- Approved quality, machinery, certification, capacity, warranty, or turnaround claims, if any
- Privacy contact, retention period, and final legal policy
- Internal enquiry recipient
- Verified Resend sending domain and sender address
- Appwrite region, project, database/table resources, API permissions, and function runtime
- Hosting choice: Vercel or Appwrite Sites
- Production anti-spam/rate-limit storage choice
- Analytics and cookie-consent requirements, if any

## Phase 0 approval gate

Phase 0 is complete when the project owner approves:

1. The objectives and exclusions
2. Sitemap and service routes
3. Page content structure
4. Enquiry workflow
5. SEO, accessibility, and performance targets
6. Ordered implementation phases
7. Acceptance criteria
8. Recorded assumptions and placeholders

After approval, work may begin on Phase 1 only.
