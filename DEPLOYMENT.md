# Production deployment

This document is the production runbook for the Acrylic Innovations website.
The site is technically buildable, but it must not be presented as production
ready until every launch-critical item in
[`LAUNCH_PLACEHOLDERS.md`](./LAUNCH_PLACEHOLDERS.md) is resolved.

## Recommended architecture

Use the architecture from the approved brief:

- Website and Next.js API route: Vercel
- Database and enquiry function: Appwrite Cloud
- Transactional email: Resend
- DNS: the client's domain provider

Vercel is the preferred first release because the repository is a native
Next.js application. Appwrite Sites is also a supported alternative and can run
Next.js with SSR.

Official references:

- [Deploying Next.js on Vercel](https://vercel.com/frameworks/nextjs)
- [Deploying Next.js on Appwrite Sites](https://appwrite.io/docs/products/sites/quick-start/nextjs)
- [Appwrite web-platform setup](https://appwrite.io/docs/quick-starts/web)
- [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction)

## Release gates

Do not point the public domain at a deployment until all of these are true:

- The client has selected Vercel or Appwrite Sites.
- The canonical production hostname and redirect hostname are approved.
- The deployment source repository and production branch exist.
- The Appwrite database, table, API key, and email function are deployed.
- The Appwrite function has its required variables and least-privilege scopes.
- The Resend sending domain shows as verified.
- A controlled end-to-end enquiry test passes.
- All launch-critical content and legal placeholders are approved.
- A shared production rate limit protects `/api/enquiries`.
- TypeScript, ESLint, automated tests, and the production build pass.

## Production environment variables

Configure website variables in the selected website host. Never copy values
from a local `.env.local` file into source control.

| Variable | Website host | Secret | Production requirement |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | No | Final HTTPS canonical origin without a path |
| `NEXT_PUBLIC_APPWRITE_ENDPOINT` | Yes | No | Production Appwrite HTTPS API endpoint |
| `NEXT_PUBLIC_APPWRITE_PROJECT_ID` | Yes | No | Production project ID |
| `NEXT_PUBLIC_APPWRITE_PROJECT_NAME` | Optional | No | Descriptive project name only |
| `APPWRITE_API_KEY` | Yes | Yes | Server key with `sessions.write`, `rows.read`, `rows.write`, and `execution.write` |
| `APPWRITE_DATABASE_ID` | Yes | No | `acrylic_innovations`, unless the resource ID is changed deliberately |
| `APPWRITE_ENQUIRIES_TABLE_ID` | Yes | No | `enquiries`, unless changed deliberately |
| `APPWRITE_CMS_TABLE_ID` | Yes | No | `site_content`, unless changed deliberately |
| `APPWRITE_EMAIL_FUNCTION_ID` | Yes | No | Deployed enquiry-email function ID |
| `ENQUIRY_IP_HASH_SALT` | Yes | Yes | Random value of at least 32 characters |
| `ADMIN_EMAILS` | Yes | Yes | Comma-separated Appwrite user emails allowed to access `/admin` |

The following variables belong to the Appwrite Function, not the website host:

| Variable | Secret | Production requirement |
| --- | --- | --- |
| `ENQUIRY_DATABASE_ID` | No | Same database used by the website |
| `ENQUIRY_TABLE_ID` | No | Same enquiry table used by the website |
| `RESEND_API_KEY` | Yes | Restricted production Resend key |
| `ENQUIRY_FROM_EMAIL` | No | Address on the verified sending domain |
| `ENQUIRY_TO_EMAIL` | No | Client-approved internal recipient |

Appwrite supplies the function endpoint, project ID, and dynamic API key at
runtime. Do not manually create `APPWRITE_FUNCTION_*` variables in production.

For Vercel, scope production secrets to the Production environment. Variable
changes require a new deployment. For Appwrite Sites, add variables in the
site's Environment variables settings, mark secrets as secret, and redeploy;
Appwrite also applies variable changes only to subsequent deployments:

- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Appwrite Sites environment variables](https://appwrite.io/docs/products/sites/environment-variables)

## Canonical domain

The current code uses `https://www.acrylicinnovations.com` as the safe
production fallback. The domain owner must approve either the `www` or apex
form before launch.

1. Set `NEXT_PUBLIC_SITE_URL` to the approved HTTPS origin.
2. Configure the other hostname as a permanent redirect to the canonical host.
3. Attach the canonical hostname to the production deployment.
4. Confirm HTTPS is active before enabling the redirect.
5. Verify the homepage canonical, every service canonical, and every sitemap
   URL uses the same hostname.
6. Do not use a deployment-preview URL as the canonical production origin.

The URL resolver rejects remote HTTP origins and paths. It also prevents a
localhost value from becoming the canonical origin in a production build.

## Appwrite production configuration

### Project and platform

1. Open the production Appwrite project.
2. Add a Web platform for the live production hostname. Enter the hostname,
   without a scheme or path.
3. Add only intentional preview or staging hostnames.
4. Confirm the website endpoint and project ID match the selected project.

Appwrite requires the live domain as a production Web platform to avoid CORS
failures for browser SDK use.

### Database and website key

Create the database and `enquiries` table exactly as described in
[`appwrite/README.md`](./appwrite/README.md).

- Leave browser table permissions empty.
- Grant the website runtime key only `sessions.write`, `rows.read`,
  `rows.write`, and `execution.write`.
- Do not grant users or guests direct write access.
- Store the key only as a secret website-host variable.

### Website editor

The private editor is available at `/admin`. Before using it:

1. Add `APPWRITE_CMS_TABLE_ID=site_content` and `ADMIN_EMAILS` to the website
   host.
2. Create each authorized editor as an email/password user in Appwrite Auth.
   There is no public registration route.
3. Run `pnpm appwrite:setup-cms` locally with a temporary setup key that
   includes `tables.read` and `tables.write`.
4. Confirm the `content`, `schemaVersion`, and `updatedBy` columns show as
   available in Appwrite.
5. Replace the temporary setup key with the restricted runtime key described
   above, then redeploy.

The CMS table and rows have no browser permissions. Public content reads and
editor writes happen through the Next.js server. Admin sessions use an
HTTP-only, secure, same-site cookie, and every write checks both the Appwrite
session and the `ADMIN_EMAILS` allowlist.

### Email function

Deploy `appwrite/functions/send-enquiry-email` using:

- A currently supported Node.js runtime
- Root directory: `appwrite/functions/send-enquiry-email`
- Build command: `npm install && npm run build`
- Entrypoint: `dist/main.js`
- Execute access: empty
- Dynamic-key scopes: `rows.read` and `rows.write`

The website invokes the function asynchronously with a Server SDK key, so the
function must not be exposed to public execution. Configure the function
variables from the table above, redeploy it, and run a controlled execution
before enabling production traffic.

## Resend domain authentication

1. Add a sending domain owned by the client in Resend. A dedicated subdomain
   such as `updates.example.com` can isolate sending reputation.
2. Copy the exact SPF and DKIM records generated by Resend into the authoritative
   DNS provider. Do not invent or copy example record values.
3. Wait until Resend reports the domain as `verified`.
4. Set `ENQUIRY_FROM_EMAIL` to an address on that verified domain.
5. Add DMARC only after SPF and DKIM pass. Start with monitoring:

   ```text
   Name: _dmarc
   Type: TXT
   Value: v=DMARC1; p=none; rua=mailto:<approved-reporting-address>;
   ```

6. Send tests to at least two mailbox providers and verify the message headers
   report SPF, DKIM, and DMARC as passing.
7. Review DMARC reports before moving gradually to `p=quarantine` or
   `p=reject`.

Resend requires SPF and DKIM for verification and recommends beginning DMARC
with a monitoring policy:

- [Managing Resend domains](https://resend.com/docs/dashboard/domains/introduction)
- [Implementing DMARC](https://resend.com/docs/dashboard/domains/dmarc)

## Website deployment

### Option A: Vercel

1. Connect the production source repository.
2. Select the approved production branch and this repository as the root.
3. Allow Vercel to detect Next.js.
4. Configure all website-host environment variables.
5. Create a preview deployment.
6. Run the post-deployment checklist against the preview.
7. Promote the verified deployment to production.
8. Attach the canonical domain and configure the redirect hostname.

### Option B: Appwrite Sites

1. Connect the production source repository from the Appwrite project.
2. Select the approved production branch and repository root.
3. Select Next.js with SSR.
4. Use `pnpm install --frozen-lockfile` as the install command.
5. Use `pnpm build` as the build command.
6. Use `.next` as the output directory.
7. Configure the website variables and mark secrets as secret.
8. Deploy to the generated domain and complete the post-deployment checks.
9. Add the custom canonical domain only after the generated deployment passes.

Appwrite Sites provides generated TLS-enabled domains and supports custom
domains:

- [Appwrite Sites domains](https://appwrite.io/docs/products/sites/domains)
- [Appwrite Sites framework support](https://appwrite.io/docs/products/sites/frameworks)

## Health check

`GET /api/health` is the production readiness endpoint.

- `200 {"status":"ok"}` means the website runtime configuration is valid and
  an email function ID is present.
- `503 {"status":"unavailable"}` means required runtime configuration is
  missing or invalid.
- Responses are not cached or indexed.
- The response never identifies missing variables, providers, credentials, or
  infrastructure.

This is a configuration check, not an external dependency transaction. The
post-deployment enquiry test is still required to prove Appwrite persistence
and email delivery.

## Post-deployment checklist

Record the deployment URL, source revision, tester, and time.

### Availability and security

- [ ] `/api/health` returns `200` and only `{"status":"ok"}`.
- [ ] HTTPS is valid on the canonical and redirect hostnames.
- [ ] HTTP redirects to HTTPS.
- [ ] The non-canonical hostname redirects permanently to the canonical one.
- [ ] Security headers are present on pages and API responses.
- [ ] `/api/enquiries` has a shared host-level rate limit.
- [ ] Provider logs contain no API keys, complete messages, or email bodies.

### Content and SEO

- [ ] Approved logo, imagery, contact details, company copy, and legal text are
      live.
- [ ] The homepage and each public page have the approved title and description.
- [ ] Canonicals use the production hostname.
- [ ] `/sitemap.xml` uses the production hostname and excludes private routes.
- [ ] `/robots.txt` references the production sitemap.
- [ ] `/thank-you` is no-indexed.
- [ ] Structured data contains no unverified business facts.
- [ ] The production property is added to Google Search Console.
- [ ] The sitemap is submitted after DNS and canonical verification.

### Enquiry workflow

Use a controlled address owned by the project team.

- [ ] Invalid input is rejected with safe field errors.
- [ ] Honeypot, size, and rate-limit protections return safe responses.
- [ ] A valid enquiry creates exactly one private Appwrite row.
- [ ] A rapid duplicate does not create or email a second enquiry.
- [ ] The browser redirects to `/thank-you?ref=<safe-reference>`.
- [ ] The internal notification reaches only the approved recipient.
- [ ] The customer confirmation reaches the controlled test inbox.
- [ ] Both messages display escaped content correctly.
- [ ] The row changes from `pending` to `sent`.
- [ ] A forced email failure records `failed` without exposing personal data.

### Device, accessibility, and performance

- [ ] Test current Chrome, Safari, Firefox, and Edge.
- [ ] Test at least one iOS and one Android device.
- [ ] Complete a keyboard-only navigation and form pass.
- [ ] Verify focus, error announcements, and reduced-motion behavior.
- [ ] Run Lighthouse against production on mobile and desktop.
- [ ] Record performance exceptions and corrective owners.
- [ ] Confirm analytics and consent behavior, or confirm that analytics remains
      intentionally absent.

## Rollback checklist

Before every production release:

- [ ] Identify and retain the last known-good website deployment.
- [ ] Record the active Appwrite function deployment.
- [ ] Export or record environment-variable names and configuration ownership;
      never export secret values into the repository.
- [ ] Confirm the release does not include destructive database changes.

If the website release fails:

1. Stop promotion or remove traffic from the failed deployment.
2. Restore the last known-good deployment.
   - Vercel: use Instant Rollback or `vercel rollback`.
   - Appwrite Sites: reactivate the last known-good successful deployment.
3. Verify the canonical domain, `/api/health`, main pages, and enquiry form.
4. Check whether the failed release changed environment variables. A deployment
   rollback may not restore current provider configuration.
5. Keep the failed deployment and logs for diagnosis without copying personal
   enquiry data into tickets.

If the email function fails:

1. Disable new function promotion or restore its last known-good deployment.
2. Keep saved enquiry rows; do not delete or replay them blindly.
3. Identify rows with `emailStatus=failed`.
4. Correct configuration, run one controlled test, then retry only confirmed
   failed rows with the existing idempotency safeguards.

If a credential is exposed:

1. Revoke and replace it at the provider immediately.
2. Update the relevant secret environment variable.
3. Redeploy the affected website or function.
4. Verify the old credential no longer works.
5. Review audit logs without copying personal data into the incident record.

After recovery, document the cause, affected deployment, verification evidence,
and preventive action before resuming normal releases.

Vercel's rollback documentation notes that routing can be restored to a
previous deployment without rebuilding, while environment configuration must
still be checked separately:

- [Rolling back a Vercel deployment](https://vercel.com/docs/deployments/rollback-production-deployment)
- [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
