"use server"

import 'server-only'
import {randomUUID} from "node:crypto"
import {cookies} from "next/headers"
import {redirect} from "next/navigation"
import {getRedis} from "@/app/_lib/redis"
import {
  TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME,
  TOKEN_AUTH_REDIS_SESSION_KEY_PREFIX,
} from "@/app/token_auth_redis/_utilities/authentication"
import {fetchDataFromRailsForServerWithTokenAuthRedis} from "@/app/token_auth_redis/server_components/fetcher"

const SESSION_TTL_SECONDS = 60 * 60 * 24

export async function handleTokenAuthRedisLoginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const {data} = await fetchDataFromRailsForServerWithTokenAuthRedis("/auth_token", {
    method: "POST",
    body: JSON.stringify({
      user: {
        email, password
      }
    }),
    json: true,
    skipAuthorization: true,
  })
  const cookieStore = await cookies()
  const redis = await getRedis()

  if (data.error) {
    cookieStore.delete(TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME)
    redirect("/token_auth_redis/session/new")
  } else {
    const sessionId = randomUUID()

    cookieStore.set(TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME, sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" || process.env.NODE_ENV === "development",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    })

    await redis.set(
      `${TOKEN_AUTH_REDIS_SESSION_KEY_PREFIX}${sessionId}`,
      data.auth_token,
      {
        expiration: {
          type: "EX",
          value: SESSION_TTL_SECONDS,
        },
      }
    )

    redirect('/token_auth_redis/server_components/posts')
  }
}

export async function handleTokenAuthRedisLogoutAction() {
  await fetchDataFromRailsForServerWithTokenAuthRedis("/auth_token", {
    method: "DELETE",
  })
  const cookieStore = await cookies()
  cookieStore.delete(TOKEN_AUTH_REDIS_SESSION_COOKIE_NAME)

  redirect("/token_auth_redis/session/new")
}
