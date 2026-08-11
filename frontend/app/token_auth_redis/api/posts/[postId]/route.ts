import {NextRequest} from "next/server";
import {rejectInvalidOrigin} from "@/app/_lib/csrf"
import {fetchDataFromRailsForRouteHandlerWithToken} from "@/app/token_auth_redis/api/fetcher"

export async function GET(req: NextRequest, {params}: { params: Promise<{ postId: string }> }) {
  const {postId} = await params;
  return fetchDataFromRailsForRouteHandlerWithToken(`/posts/${postId}`)
}

export async function PATCH(req: NextRequest, {params}: { params: Promise<{ postId: string }> }) {
  const invalidOriginResponse = rejectInvalidOrigin(req)
  if (invalidOriginResponse) {
    return invalidOriginResponse
  }
  const {postId} = await params;

  return fetchDataFromRailsForRouteHandlerWithToken(`/posts/${postId}`, {
    method: "PATCH",
    body: await req.text(),
    json: true,
  })
}
