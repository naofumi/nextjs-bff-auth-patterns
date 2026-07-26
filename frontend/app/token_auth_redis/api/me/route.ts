import {NextRequest} from "next/server"
import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth_redis/api/fetcher"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/me`)
}
