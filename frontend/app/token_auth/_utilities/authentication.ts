import 'server-only'

import {cookies} from "next/headers"
import {redirect} from "next/navigation"

export async function authTokenOrRedirectToLogin() {
  const auth_token = await getAuthToken()
  if (!auth_token) {
    redirect("/token_auth/session/new")
  }
  return auth_token
}

export async function getAuthToken() {
  return (await cookies()).get('auth_token')?.value
}

