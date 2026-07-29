# send-enquiry-email

Appwrite Function that sends:

1. A fixed-recipient internal enquiry notification.
2. A confirmation email to the validated enquirer.

The function accepts only:

```json
{ "enquiryRowId": "<APPWRITE_ROW_ID>" }
```

It reads all other content from the private `enquiries` table. The caller
cannot choose the internal recipient or email subject.

## Appwrite configuration

- Function ID: `send-enquiry-email`
- Runtime: a currently supported Node.js TypeScript runtime
- Root directory: `appwrite/functions/send-enquiry-email`
- Build command: `npm install && npm run build`
- Entrypoint: `dist/main.js`
- Execute access: may remain empty because the website invokes it with a Server
  SDK API key
- Dynamic API key scopes: `rows.read`, `rows.write`

## Function variables

Configure these in the Appwrite Console and redeploy after any change:

```dotenv
ENQUIRY_DATABASE_ID=acrylic_innovations
ENQUIRY_TABLE_ID=enquiries
RESEND_API_KEY=
ENQUIRY_FROM_EMAIL=website@acrylicinnovations.com
ENQUIRY_TO_EMAIL=info@acrylicinnovations.com
```

Mark `RESEND_API_KEY` as secret. `ENQUIRY_FROM_EMAIL` must use a sender/domain
verified in Resend.

Appwrite supplies the function endpoint, project ID, and dynamic API key at
runtime. For local-only execution, the implementation also accepts:

```dotenv
FUNCTION_APPWRITE_ENDPOINT=
FUNCTION_APPWRITE_PROJECT_ID=
FUNCTION_APPWRITE_API_KEY=
```

Never commit production values.

## Delivery behavior

- An enquiry already marked `sent` is skipped.
- Resend idempotency keys are derived from the enquiry row ID.
- All user-supplied content is escaped before entering HTML.
- Internal and customer recipients cannot be supplied by the caller.
- A successful pair of sends changes `emailStatus` to `sent`.
- A failure changes `emailStatus` to `failed`.
- Logs contain event names, safe references, and error types only.
