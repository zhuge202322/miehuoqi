# Miehuoqi website

Next.js website with a built-in content management backend.

## Local run

```powershell
npm ci
npm run build
npm run start -- -p 4013
```

Website: `http://localhost:4013`

Admin: `http://localhost:4013/admin/login`

Admin credentials are configured with `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and
`ADMIN_SESSION_SECRET`. Copy `.env.example` to `.env.local` and replace the
placeholder values before deployment.

## Content storage

- Local structured content: `data/cms.json`
- Local uploaded images: `public/uploads/`
- Vercel production storage: private Vercel Blob

When `BLOB_READ_WRITE_TOKEN` is available, the CMS content, administrator
password record, and uploaded images are stored in Vercel Blob. Without that
variable the application keeps using the local filesystem, which is suitable
for local development or a server with a persistent volume.

## Deploy to Vercel

1. Import the GitHub repository into Vercel as a Next.js project.
2. In the Vercel project, open Storage and create a **private Blob store**.
3. Connect the store to the project so Vercel injects `BLOB_READ_WRITE_TOKEN`.
4. Add these production environment variables:

```text
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong initial password>
ADMIN_SESSION_SECRET=<long random secret>
ADMIN_COOKIE_SECURE=true
```

5. Deploy the project. The tracked `data/cms.json` seeds the site until the
   first admin edit is saved to Blob.

Keep `ADMIN_SESSION_SECRET` unchanged between deployments. Changing it signs
out all administrator sessions.
