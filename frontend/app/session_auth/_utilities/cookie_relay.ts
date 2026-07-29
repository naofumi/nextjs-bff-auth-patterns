import {NextResponse} from "next/server"
import {cookies} from "next/headers"

export async function relayRailsResponseCookies(headers: Headers) {
  const railsResponse = new NextResponse(null, {headers})
  const nextResponseCookies = await cookies()

  for (const cookie of railsResponse.cookies.getAll()) {
    nextResponseCookies.set(cookie)
  }
}
