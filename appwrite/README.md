# Appwrite enquiry resources

Phase 5 uses Appwrite's current TablesDB API from the server only.

## Required resources

- Database ID: `acrylic_innovations`
- Table ID: `enquiries`
- Browser permissions: none
- Row permissions created by the website: empty

Create the database and table in the Appwrite Console before enabling the
enquiry endpoint. The server API key must use the least privilege needed to
create and update enquiry rows and execute the designated email function:
`rows.write` and `execution.write`.

## Table columns

| Key | Type | Required | Maximum / values |
| --- | --- | --- | --- |
| `name` | varchar | Yes | 100 |
| `company` | varchar | No | 150 |
| `email` | email or varchar | Yes | 254 |
| `phone` | varchar | Yes | 30 |
| `service` | varchar | No | 80 |
| `subject` | varchar | No | 150 |
| `projectLocation` | varchar | No | 150 |
| `message` | text | Yes | 3,000 |
| `sourcePage` | varchar | No | 500 |
| `status` | enum | Yes | `new`, `contacted`, `closed`, `spam` |
| `emailStatus` | enum | Yes | `pending`, `sent`, `failed` |
| `ipHash` | varchar | No | 64 |
| `userAgent` | varchar | No | 500 |
| `consent` | boolean | Yes | |
| `createdAt` | datetime | Yes | ISO 8601 |

Appwrite also provides the system `$createdAt` field. The explicit `createdAt`
column is retained because it is part of the approved enquiry schema.

## Security model

The browser submits to `/api/enquiries`; it never receives the Appwrite API key
and never writes directly to TablesDB. The API route validates and normalizes
the payload, applies a basic rate limit, stores a salted IP hash rather than the
raw address, creates the row with no public permissions, and then invokes the
configured email function asynchronously.

The Phase 11 limiter and duplicate cache are bounded, per-instance safeguards.
A shared platform, firewall, or reverse-proxy limit must also protect
`/api/enquiries` in a multi-instance production deployment.

## Email function

The Phase 7 function source and configuration instructions are in
[`functions/send-enquiry-email`](./functions/send-enquiry-email/README.md).
Its dynamic Appwrite key needs only `rows.read` and `rows.write`.
