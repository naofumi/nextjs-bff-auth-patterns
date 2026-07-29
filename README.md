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

## Authentication Patterns

### The Session Cookie Proxy pattern

This scheme uses regular Rails sessions. Next.js proxies cookies between the browser and the Rails server, without modifying the cookie contents.

* We use Rails ERB views for the login page. Rails creates a regular Rails session configured for cross-subdomain use.
* When sending requests inside server components or server actions, "Cookie" headers from the Browser ⇒ Next.js request are transferred without modification to the Next.js ⇒ Rails request.
* Additionally, when receiving responses inside server actions, the "Set-cookie" headers from the Rails ⇒ Next.js response are transferred without modification to the Next.js ⇒ Browser response.
* Note that Server Components do not allow you to set cookies. Setting cookies can only happen inside server actions or Route Handlers. 
  * We avoid session schemes where the cookie payload will change. For example, when you use `:cookie_store` for the Rails `cookie.session_store`, session data is stored inside the session cookie payload and will frequently change. Instead, we use opaque session IDs that can remain constant even when session content changes (in our case, we use `:active_record_store`).
* CSRF protection is mandatory on Browser ⇒ Next.js, Next.js ⇒ Rails and Browser ⇒ Rails requests.
  * For Browser ⇒ Next.js non-GET requests, we use Server Actions which provide origin-based CSRF protection. Note that if we had used Route Handlers, these do not have CSRF protection built-in, and we would need to add this manually.
  * For non-GET Browser ⇒ Rails and Next.js ⇒ Rails requests, we fetch CSRF tokens from Rails before sending non-GET requests to Rails. These are added to the "X-CSRF-Token" request header. 
  * CSRF protection is mandatory on Rails because it accepts direct access from browsers and not only server-to-server traffic.
* Direct Browser ⇒ Rails requests are possible since the browser holds Rails session cookies. Note that the subdomains are different, so we use subdomain session cookies and set CORS to allow browsers on the Next.js subdomain to access Rails.

This pattern has the following characteristics:

* Next.js does not create its own session. We only use Rails sessions. 
* Sharing authentication state between Next.js and other technologies that use Rails sessions is seamless and always synchronized.

### The Browser-Held Token Proxy pattern

This pattern uses Rails-issued tokens. Next.js reads tokens from an HttpOnly cookie on the browser and sends them with every request to the Rails server.

Token-based authentication is often used in microservices architectures.

* On successful login, the Rails server issues a token and sends it to Next.js. Next.js stores the token inside an HttpOnly cookie on the browser.
* On Next.js ⇒ Rails requests, Next.js will read the token from the cookie and attach it to the request in the "Authorization" header.
* Client-side requests (Browser ⇒ Rails) need to pass through the Route Handler since the Browser cannot read the HttpOnly cookie. The Browser ⇒ Next.js request sends the cookie to the Route Handler. Inside the Next.js (Route Handler) ⇒ Rails request, Next.js will read the token from the cookie and attach it to the request in the "Authorization" header. 
* CSRF protection is mandatory for the Browser ⇒ Next.js request but is unnecessary for the Next.js ⇒ Rails request.
  * Route Handlers do not provide CSRF protection, so we implemented our own origin-based guard.
  * The Next.js ⇒ Rails request does not involve cookies and does not need CSRF protection.

This pattern has the following characteristics:

* Next.js does not create its own session. We only use Rails-issued tokens.
* Authentication state is not automatically shared between Next.js and other technologies that use Rails sessions.

### The Server-Held Token Proxy pattern

In addition to Rails-issued tokens, Next.js creates a separate session that uses a Redis database to store session state. Tokens are retrieved from the session and relayed to the Rails server in the Authorization header.

* On successful login, Rails issues a token and sends it to Next.js. 
  * Next.js creates a session identified by a session_id. The session_id is stored inside an HttpOnly cookie on the browser.
  * The token is stored inside the session.
* On Next.js ⇒ Rails requests, Next.js will read the token from the session and attach it to the "Authorization" header.
* Client-side requests (Browser ⇒ Rails) need to pass through the Route Handler since the Browser cannot access the token. The Browser ⇒ Next.js request sends the session_id to the Route Handler. Inside the Next.js (Route Handler) ⇒ Rails request, Next.js will read the token from the session and attach it to the request in the "Authorization" header.
* CSRF protection is mandatory for the Browser ⇒ Next.js request but is unnecessary for the Next.js ⇒ Rails request.
    * Route Handlers do not provide CSRF protection, so we implemented our own origin-based guard.
    * The Next.js ⇒ Rails request does not involve cookies and does not need CSRF protection.
* You can revoke access by deleting the session entry in Redis. This is in addition to revoking the token on the Rails side.
* The Rails-issued token can be fully kept out of the browser. However, attackers who steal the cookie can still use the session_id to impersonate the user.
* Note that if Next.js is breached, the attacker can steal session information and hence tokens for a large number of users.

### Summary

<table>
  <thead>
    <tr>
      <th>Pattern</th>
      <th>Credential held by the browser</th>
      <th>State held by Next.js</th>
      <th>Direct Browser ⇒ Rails requests</th>
      <th>Shares Rails authentication state</th>
      <th>Relative complexity</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Session Cookie Proxy</td>
      <td>Rails session ID in an HttpOnly cookie</td>
      <td>None</td>
      <td>Yes</td>
      <td>Yes, automatically</td>
      <td>Low</td>
    </tr>
    <tr>
      <td>Browser-Held Token Proxy</td>
      <td>Rails-issued token in an HttpOnly cookie</td>
      <td>None</td>
      <td>No; requests must pass through Next.js</td>
      <td>No, not automatically</td>
      <td>Medium</td>
    </tr>
    <tr>
      <td>Server-Held Token Proxy</td>
      <td>Next.js session ID in an HttpOnly cookie</td>
      <td>Rails-issued token and session data in Redis</td>
      <td>No; requests must pass through Next.js</td>
      <td>No, not automatically</td>
      <td>High</td>
    </tr>
  </tbody>
</table>

* If the Session Cookie Proxy pattern matches your needs, this is the simplest approach. It also allows you to share authentication state seamlessly among different technologies.
* The Browser-Held Token Proxy pattern gives you token-based authentication, while keeping the approach simple.
* The Server-Held Token Proxy pattern introduces a second session and increases complexity, but may be necessary for additional security and flexibility.

A Next.js BFF adds another server boundary, but it does not necessarily require another authentication boundary. If Rails already owns the user session, forwarding that session may be simpler and more coherent than creating a parallel session in Next.js.

Also, third-party libraries or authentication platforms tend to include session management capabilities that you might not need. Beware, since they may add unnecessary complexity to your application.

## References

- [ただNext.jsを使う](https://kaminashi-developer.hatenablog.jp/entry/2026/01/06/just-use-next#BFFのインフラ権限を最小化しトークンの検証責務をバックエンドAPIが持つこと)
