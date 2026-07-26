import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth_redis/api/fetcher"
import {NextRequest} from "next/server"

export async function GET(_req: NextRequest) {
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts`)
}
