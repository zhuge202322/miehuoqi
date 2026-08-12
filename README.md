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

- SQLite database: `data/miehuoqi.sqlite`
- Uploaded images: `data/uploads/`
- Initial seed data: `data/cms.json`

On first start the application creates the SQLite schema and imports
`data/cms.json`. An existing `data/admin-auth.json` is also imported once so a
locally changed administrator password is preserved.

Use `SQLITE_DATABASE_PATH` and `UPLOAD_DIRECTORY` to place writable data outside
the release directory on a VPS.

## Deploy to a VPS

The server needs Node.js 22 or newer because `better-sqlite3` is a native Node
module. Example production environment:

```text
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong initial password>
ADMIN_SESSION_SECRET=<long random secret>
ADMIN_COOKIE_SECURE=true
SQLITE_DATABASE_PATH=/var/lib/miehuoqi/miehuoqi.sqlite
UPLOAD_DIRECTORY=/var/lib/miehuoqi/uploads
```

Create the persistent directory and give the application user ownership:

```bash
sudo mkdir -p /var/lib/miehuoqi/uploads
sudo chown -R www-data:www-data /var/lib/miehuoqi
```

Install and run the application:

```bash
npm ci
npm run build
npm run start -- -p 4013
```

Run the Node process with systemd or PM2, and reverse proxy it through Nginx to
`127.0.0.1:4013`. Back up `/var/lib/miehuoqi` to preserve the database and
uploaded images.

Keep `ADMIN_SESSION_SECRET` unchanged between deployments. Changing it signs
out all administrator sessions.
