import {NextRequest} from "next/server"
import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth/api/_utilities/api_routes_fetch"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/me`)
}
