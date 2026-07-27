import "server-only"

import {cookies} from "next/headers"
import {redirect} from "next/navigation"
import {getRedis} from "@/app/_lib/redis"

export const TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME = "next_auth_token_redis_session"
export const TOKEN_AUTH_REDIS_SESSION_KEY_PREFIX = "auth-token:"

export async function authTokenRedisOrRedirectToLogin() {
  const auth_token = await getAuthTokenRedis()
  if (!auth_token) {
    redirect("/token_auth_redis/session/new")
  }
  return auth_token
}

export async function getAuthTokenRedis() {
  const sessionId = (await cookies()).get(TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME)?.value

  if (!sessionId) {
    return undefined
  }

  const redis = await getRedis()
  return (await redis.get(`${TOKEN_AUTH_REDIS_SESSION_KEY_PREFIX}${sessionId}`)) ?? undefined
}
