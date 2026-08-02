import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth/api/_utilities/api_routes_fetch"
import {NextRequest} from "next/server"

export async function GET() {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}

// Deliberately vulnerable to CSRF for demonstration purposes.
// This mirrors the token_auth_redis Route Handler and intentionally performs
// no Origin validation before using the browser-held token.
export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const title = formData.get("title")
  const body = formData.get("body")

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
