"use server"

import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import {cookies} from "next/headers"
import {redirect} from "next/navigation"
import "server-only"
import {relayRailsResponseCookies} from "@/app/session_auth/_utilities/cookie_relay"

export async function handleLogoutAction() {
  const {csrfToken} = (await fetchDataFromRailsForServerWithSessionAuth("/csrf_token")).data
  const {headers} = await fetchDataFromRailsForServerWithSessionAuth("/session", {method: "DELETE", csrfToken: csrfToken})

  await relayRailsResponseCookies(headers)

  redirect(`/session_auth/session/new`)
}
