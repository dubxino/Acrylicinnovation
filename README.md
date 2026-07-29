# Acrylic Innovations

Corporate website for Acrylic Innovations Glass & Plastic Engraving LLC.

## Local development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

## Environment

Copy `.env.example` to `.env.local` and provide the server-only Appwrite
credentials before exercising `POST /api/enquiries`. Do not commit `.env.local`.

The required Appwrite database and table are documented in
[`appwrite/README.md`](./appwrite/README.md).

Security controls and production assumptions are documented in
[`SECURITY.md`](./SECURITY.md).

Production environment setup, release verification, and rollback procedures are
documented in [`DEPLOYMENT.md`](./DEPLOYMENT.md). Items that still require
client or account-owner approval are tracked in
[`LAUNCH_PLACEHOLDERS.md`](./LAUNCH_PLACEHOLDERS.md).

The implementation follows the approved
[`PROJECT_SPECIFICATION.md`](./PROJECT_SPECIFICATION.md). Work must continue one
approved phase at a time.
