import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth_redis/api/fetcher"
import {NextRequest} from "next/server"
import {rejectInvalidOrigin} from "@/app/_lib/csrf"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}

// Deliberately vulnerable to CSRF for demonstration purposes.
//
// This Route Handler turns a cookie-backed Redis session into a bearer token without CSRF protection.
// Therefore, a malicious cross-origin, same-site POST request can mutate state on the Rails server
// if the user is logged in with a cookie-backed Redis session.
export async function POST(req: NextRequest) {
  // const invalidOriginResponse = rejectInvalidOrigin(req)
  // if (invalidOriginResponse) {
  //   return invalidOriginResponse
  // }

  return fetchDataFromRailsForRouteHandlerWithToken("/posts", {
    method: "POST",
    body: await req.text(),
    json: true,
  })
}
