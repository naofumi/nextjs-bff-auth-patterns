import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth_redis/api/fetcher"
import {NextRequest} from "next/server"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}

// Deliberately vulnerable to CSRF for demonstration purposes.
//
// This Route Handler turns a cookie-backed Redis session into a bearer token
// without checking the request's Origin. A cross-origin, same-site HTML form
// can therefore make an authenticated request even though the attacker cannot
// read either the session cookie or the response.
export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const title = formData.get("post[title]")
  const body = formData.get("post[body]")

  return fetchDataFromRailsForRouteHandlerWithToken("/posts", {
    method: "POST",
    body: JSON.stringify({
      post: {
        title,
        body,
      },
    }),
  })
}
