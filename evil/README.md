# Evil CSRF demo

This is a deliberately separate, dependency-free website that submits ordinary
HTML forms to the backend. It cannot read the cross-origin response, but CORS
does not prevent it from sending a simple form request.

## Local setup

From the repository root, run these processes in separate terminals:

```bash
npm --prefix frontend run dev
npm --prefix evil start
npm --prefix frontend run proxy
```

Open <https://evil.app.localhost>. The reserved `.localhost` name resolves to
the loopback interface without an `/etc/hosts` entry. Caddy terminates local
HTTPS and proxies the attacker site to `127.0.0.1:3002`.

The single form targets the deliberately vulnerable Next.js Route Handler at
`https://next.app.localhost/token_auth_redis/api/posts`.

`evil.app.localhost` and `next.app.localhost` are different origins but belong
to the same site. This means a `SameSite=Lax` cookie can accompany the form
submission, allowing the example to isolate the missing CSRF check in the
Next.js Route Handler.
