import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth/api/_utilities/api_routes_fetch"
import {NextRequest} from "next/server"
import {rejectInvalidOrigin} from "@/app/_lib/csrf"

export async function GET() {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}

export async function POST(req: NextRequest) {
  const invalidOriginResponse = rejectInvalidOrigin(req)
  if (invalidOriginResponse) {
    return invalidOriginResponse
  }

  return fetchDataFromRailsForRouteHandlerWithToken("/posts", {
    method: "POST",
    body: await req.text(),
    json: true,
  })
}
