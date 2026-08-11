## Next.js Authentication Patterns

This is a repository to investigate authentication patterns when using Next.js as a BFF and Rails as the backend. We will look into the following aspects:

* What does a simple pattern look like versus a complex one?
* Which pattern allows us to seamlessly share sessions between different frontend technology stacks?
   * Traditional server-rendered pages.
   * SPAs.
   * SSR or RSC-based Next.js applications.
 
The core argument is that **your Rails backend already has authentication. Does Next.js really need another authentication system?**

## Setup

Caddy is used for development with secure cookies and cross-subdomain communication.

The development proxy exposes the frontend and Rails API as technology-specific
HTTPS subdomains of `app.localhost`:

- Next.js frontend: `https://next.app.localhost`
- Rails API: `https://rails.app.localhost`
- Shared cookie domain: `.app.localhost`

The `.localhost` names resolve to the loopback interface in modern browsers, so
no `/etc/hosts` entries are needed.

Install Caddy once:

```shell
brew install caddy
```

Then run each process in its own terminal:

**Backend Rails**
```shell
cd backend
bin/dev -p 3001
```

**Frontend Next.js**
```shell
cd frontend
npm run dev
```

**Caddy proxy**
```shell
cd frontend
npm run proxy
```

**Redis (Requires Docker)**
```shell
cd frontend
npm run redis:up
```

On its first run, Caddy creates a local certificate authority and may ask for
permission to add it to the system trust store. Visit
`https://next.app.localhost`; do not use the direct `localhost:3000` URL when
testing secure cookies.

These shared, non-secret development defaults are checked into
`.env.development`:

```dotenv
NEXT_PUBLIC_FRONTEND_HOST=https://next.app.localhost
NEXT_PUBLIC_BACKEND_HOST=https://rails.app.localhost
BACKEND_INTERNAL_HOST=http://127.0.0.1:3001
REDIS_URL=redis://:local-dev-password@localhost:6379
```

## Development tasks

### Syncing CSS

The frontend CSS is copied to and overwrites the backend CSS with the following command.

```shell
cd backend
rake styles:copy
```

