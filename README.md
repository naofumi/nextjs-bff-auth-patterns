## Next.js Authentication Patterns

This is a repository to investigate Next.js authentication patterns. We will look into the following aspects:

* Which pattern should we use for a simple setup?
* Which pattern allows us to seamlessly share sessions between different frontend technology stacks?
   * Traditional server-rendered pages.
   * SPAs.
   * SSR or RSC-based Next.js applications.
* Can we simplify our current authentication setup?

The aim is to provide guidance for developers who are choosing an authentication pattern for their Next.js frontend.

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

### Session Auth

This scheme uses regular Rails sessions. Next.js proxies cookies between the browser and the Rails server, without ever modifying the cookie contents. 

* We use Rails ERB views for the login page. Rails creates a regular Rails session (database-based session) that is configured for cross-subdomain use.
* When sending requests inside server components or server actions, "Cookie" headers from the Browser ⇒ Next.js request are transferred without modification to the Next.js ⇒ Rails request.
* Additionally, when receiving responses inside server actions, the "Set-cookie" headers from the Rails ⇒ Next.js response are transferred without modification to the Next.js ⇒ Browser response.
* Note that Server Components do not allow you to set cookies. Setting cookies can only happen inside server actions or Route Handlers. 
  * Therefore, we avoid session schemes where the cookie payload will change. For example, if the cookie payload is a JWT containing session information, this may change frequently, especially if we are storing "last accessed at" information to keep expiration times short without degrading the user experience. Instead, we use opaque session IDs that will not change for the duration of the session (for example, database-based session IDs).
* We protect Rails sessions with CSRF tokens.
  * On non-GET requests, CSRF tokens are fetched from Rails just before sending non-GET requests to Rails. 
  * We do this both for Server Actions and direct fetches from the client.
* Browser ⇒ Next.js non-GET requests will send cookie-based credentials and require CSRF protection. Note that while Server Actions provide CSRF protection, Route Handlers do not.
* Direct Browser ⇒ Rails requests are possible since the browser holds Rails session cookies. Note that the subdomains are different, so we use subdomain session cookies and set CORS to allow browsers on the Next.js subdomain to access Rails..
* In summary, Next.js pages tap into the Rails session state. 
  * Next.js extends Rails-issued session cookies to the browser. 
  * Moving between different frontend tech stacks is seamless.
  * The authentication state is always synchronized since there is only one session.

### Token Auth

This scheme uses a stateful token-based authentication system where session state is stored on Rails. Next.js reads tokens from an http-only cookie on the browser and sends them with every request to the Rails server, without ever modifying the contents.

Token-based authentication is often used in microservices architectures.

* We have implemented a token-based authentication system on the Rails server that manages authentication and expiry.
  * A User can have more than one active token session.
  * Rails will return the token on successful login.
  * Next.js will store the token inside an http-only browser cookie.
* When sending requests from Next.js to the Rails server, Next.js will get the token from the request cookie and attach it to the request to the Rails server inside the "Authorization" header.
* Sending fetch requests directly from the browser to the Rails server is impossible because the browser will not have access to the token stored inside an http-only cookie.
* Instead, fetch requests from the browser are sent to Route Handler endpoints. Route Handlers will get the token from the request cookie and forward the request to the Rails server after attaching this inside the "Authorization" header.
* Note that since requests between Next.js and Rails do not use cookies, CSRF protection is unnecessary. Authentication between the browser and Next.js is cookie-based, however, so this will require CSRF protection. Note that while Server Actions provide CSRF protection, Route Handlers do not so we have implemented our own.
* This essentially extends the Rails-issued, token-based session to browser, using Next.js as a proxy.
* Since this is independent of session-based authentication, the login state will not be shared between Next.js and Rails ERB views.

#### Issues with using Stateless Tokens

In the Token Auth example above, we relied on the Rails server to implement stateful token creation and validation. However, it is also common to generate a JWT token on the Rails server. JWT tokens can be validated based on their signature, and they store session data internally in their payloads.

However, React Server Components can make this approach difficult if the session state changes frequently. React Server Components do not allow cookies to be set when rendering pages. Therefore, for example, storing a "last accessed at" value in the session is impractical since the session state needs to be updated on every request, but the updated JWT will not be stored in the browser cookie.

Therefore, using stateless tokens is not recommended if the JWT payload changes frequently, unless you implement a separate refresh mechanism.

### Token Auth with Redis

Next.js creates a session to manage authentication between the browser and Next.js. The session uses a Redis database for storage. The Rails-issued token is stored inside this session.

* Next.js creates a session using a random session_id UUID value. The session_id is stored inside an http-only cookie on the browser.
* The token issued by Rails on login is stored inside in Redis using the session_id as the key.
* When sending requests from Next.js to the Rails server, Next.js will get the token from Redis using the session_id from the cookie as the key. It will attach the token inside the "Authorization" header.
* The security benefit of using Redis is that the token does not touch the browser. However, since the session_id is stored inside an http-only cookie, and sending an active session_id to the Next.js server is enough to gain access to the Rails server, the benefits of using Redis may be limited
* Note that if Next.js is breached, the attacker may steal session_ids and tokens from the Redis database for a large number of users.

### Summary

* We believe that premature introduction of authentication mechanisms, libraries and third party authentication services can make things overly complicated.
* The Session Auth and Token Auth patterns above simply extend the reach of Rails-based authentication beyond the Next.js server and to the browser. Next.js itself does not provide any sessions or authentication. We believe that this approach, where Next.js does as little as possible, is often the most robust.

## References

- [ただNext.jsを使う](https://kaminashi-developer.hatenablog.jp/entry/2026/01/06/just-use-next#BFFのインフラ権限を最小化しトークンの検証責務をバックエンドAPIが持つこと)
