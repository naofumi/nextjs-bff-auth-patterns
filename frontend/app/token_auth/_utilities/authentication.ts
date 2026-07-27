import 'server-only'

import {cookies} from "next/headers"
import {redirect} from "next/navigation"

export const TOKEN_AUTH_SESSION_COOKIE_NAME = "next_auth_token_session"

export async function authTokenOrRedirectToLogin() {
  const auth_token = await getAuthToken()
  if (!auth_token) {
    redirect("/token_auth/session/new")
  }
  return auth_token
}

export async function getAuthToken() {
  return (await cookies()).get(TOKEN_AUTH_SESSION_COOKIE_NAME)?.value
}
