"use server"

import 'server-only'
import {cookies} from "next/headers"
import {redirect} from "next/navigation"
import {fetchDataFromRailsForServerWithTokenAuth} from "@/app/token_auth/server_components/fetcher"

export async function handleTokenAuthLoginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const {data} = await fetchDataFromRailsForServerWithTokenAuth("/auth_token", {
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
  if (data.error) {
    cookieStore.delete('auth_token')
    redirect("/token_auth/session/new")
  } else {
    cookieStore.set('auth_token', data.auth_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" || process.env.NODE_ENV === "development",
      sameSite: "lax",
      path: "/",
    })
    redirect('/token_auth/server_components/posts')
  }
}

export async function handleTokenAuthLogoutAction() {
  await fetchDataFromRailsForServerWithTokenAuth("/auth_token", {
    method: "DELETE",
  })
  const cookieStore = await cookies()
  cookieStore.delete('auth_token')

  redirect("/token_auth/session/new")
}
