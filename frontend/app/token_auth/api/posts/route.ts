import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth/api/_utilities/api_routes_fetch"
import {NextRequest} from "next/server"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}
