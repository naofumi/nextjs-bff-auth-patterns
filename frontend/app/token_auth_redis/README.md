# About "Next with Auth" pages

Here we have implemented a simple authentication system managed by Next.js.

* The user enters and submits their email and password in the Login page.
* Next.js sends a request to the Rails server to verify the email and password. If they are correct, the Rails server will issue an access token.
* Next.js stores the access token in a browser cookie.
* On later requests to the Rails server, Next.js will send the access token in the Authorization header together with the request.
* Rails will look up the access token and authenticate the user for the current request.
* Additionally, Next.js can verify the existence of an access token in the browser cookies and redirect the user to the login page without sending a request to the Rails server.
* However, the presence of an access token alone does not validate that the user can be authenticated. The access token may no longer be valid on the server. Therefore, a request to the Rails server is still required to verify the user's identity.
* When a user logs out, Next.js removes the access token from the browser cookies.

Although this looks fine, you can use Rails sessions for a simpler scheme as described below.

* The user enters and submits their email and password in the Login page.
* Rails will issue a session cookie. Next.js will forward the session cookie in the "Set-Cookie" header of the response to the browser. Hence, the Rails-issued session cookie will be set in the browser.
* Alternatively, you could handle just the login page with ERB. Then CSRF will just work, and the session cookie will be set on the browser without any involvement from Next.js.
* On later requests, the browser will automatically send the session cookie to Next.js.
* If Next.js needs to receive data from the Rails server, it will attach the session cookie to that request so that Rails will receive it. Rails will verify that the session id exists and that the user is authenticated.

* The key difference here is that in this simpler session cookie proxying scheme, Next.js does not handle verification of the user during the login process. Neither does it store access tokens in browser cookies. Indeed, if you use an ERB generated login form on the Rails server, even the initial setting of the session cookie on the browser does not have to be handled by Next.js. All that Next.js has to do is to forward the session cookie to the Rails server on API requests.
* If you use access tokens instead of Rails sessions, you will have to manage sessions by yourself. With the default approach, Rails automatically maintains sessions for you on the server where you can store temporary data. On the other hand, with access tokens, you need to create your own temporary data storage solution with access tokens or something else as keys.

## Problems with the access token approach

* With the access token approach, Next.js manages authentication and stores the access token, typically inside an http-only cookie on the browser. 
  * If you have pages which manage authentication using Rails sessions, the authentication state for these pages will not be synchronized with those using access tokens. Users will be logged in certain pages but logged out of others, which is counter-intuitive.
  * To synchronize authentication across pages, you should use the same approach. Note that the access token approach will not work with ERB pages. Using http-only cookies approach is easier to use universally.  
