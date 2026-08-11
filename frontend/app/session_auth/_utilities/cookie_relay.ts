import {NextResponse} from "next/server"
import {cookies} from "next/headers"

// Parse cookies from the Rails response's `Set-Cookie` headers and
// reissue them on the outgoing Next.js response.
//
// In the App Router, cookie mutations are not allowed during rendering, and
// hence this function will not work when called from a component.
// This must be called from a server action or a route handler.
export async function relayRailsResponseCookies(headers: Headers) {
  // We use the cookie parser in NextResponse
  const railsResponse = new NextResponse(null, {headers})
  const nextResponseCookies = await cookies()

  for (const cookie of railsResponse.cookies.getAll()) {
    nextResponseCookies.set(cookie)
  }
}
