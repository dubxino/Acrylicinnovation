# Security notes

## Enquiry boundary

The browser can submit only JSON to `POST /api/enquiries`. The route:

- rejects cross-origin browser requests and non-JSON media types;
- limits the request body to 16 KiB;
- rejects unknown payload keys;
- normalizes and bounds every accepted field with Zod;
- checks a hidden honeypot;
- applies a five-request, ten-minute per-IP-hash limit;
- suppresses matching submissions for two minutes;
- stores a salted SHA-256 IP hash rather than a raw address;
- creates Appwrite rows without public permissions; and
- returns only public error codes, safe field errors, and the row reference.

The limiter and duplicate cache are bounded, in-process safeguards. Production
hosting must also enforce a shared rate limit at the platform, firewall, or
reverse-proxy layer because application instances do not share memory.

## Secrets and Appwrite permissions

Only `NEXT_PUBLIC_*` identifiers may reach the browser. The Appwrite API key,
IP-hash salt, Resend key, and anti-spam secret remain server-side.

Grant the website Appwrite API key only:

- `rows.write`
- `execution.write`

Grant the email function dynamic key only:

- `rows.read`
- `rows.write`

Leave public browser table permissions and function execute access empty. Rotate
a key by creating the replacement, deploying it, verifying the workflow, and
then revoking the old key.

## Email safety

The caller supplies only an enquiry row ID to the email function. The internal
recipient and both subjects are controlled by source code or secret
configuration. User content is normalized for headers and escaped before it is
inserted into HTML. Logs contain event names, safe references, and error types;
they must not contain complete enquiry messages, credentials, or email bodies.

## Browser policy

The site sends a restrictive Content Security Policy plus HSTS in production,
clickjacking protection, MIME-sniffing protection, a strict referrer policy,
and a permissions policy that disables unused browser capabilities.

Appwrite and Resend are intentionally absent from `connect-src`: the browser
talks only to the same-origin Next.js API, and all provider calls happen on the
server.

The static site currently permits inline scripts and styles required by the
Next.js bootstrap, JSON-LD, Motion, and the no-JavaScript fallback. Moving to a
per-request nonce CSP would require dynamic rendering and should be evaluated
with the selected production host rather than silently sacrificing static page
delivery.

## Deployment checks

- Use HTTPS for the public site and Appwrite endpoint.
- Configure a random `ENQUIRY_IP_HASH_SALT` of at least 32 characters.
- Add the production hostname to Appwrite.
- Apply a shared edge or reverse-proxy rate limit to `/api/enquiries`.
- Keep Appwrite execution logs limited or disabled when privacy requires it.
- Verify the Resend sending domain before enabling email delivery.
- Confirm `.env*` files remain ignored except `.env.example`.
