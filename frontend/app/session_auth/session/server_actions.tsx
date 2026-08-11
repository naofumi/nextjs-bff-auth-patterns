"use server"

import 'server-only'
import {redirect} from "next/navigation"
import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import {relayRailsResponseCookies} from "@/app/session_auth/_utilities/cookie_relay"

export async function handleSessionAuthLoginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const csrfToken = (await fetchDataFromRailsForServerWithSessionAuth("/csrf_token")).data.csrfToken

  const {data, headers} = await fetchDataFromRailsForServerWithSessionAuth("/session", {
    method: "POST",
    body: JSON.stringify({email, password}),
    csrfToken,
    json: true,
  })
  if (data?.error) {
    redirect("/session_auth/session/new")
  } else {
    // `relayRailsResponseCookies()` extracts the `Set-Cookie` headers
    // in the Rails response and transfers them to the Next.js response.
    await relayRailsResponseCookies(headers)

    redirect('/session_auth/server_components/posts')
  }
}

