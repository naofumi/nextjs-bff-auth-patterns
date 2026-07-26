"use server"

import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import {cookies} from "next/headers"
import {redirect} from "next/navigation"
import "server-only"

// handleLogoutAction() will log you out of Rails sessions.
// Essentially, it just deletes the Rails session cookie from the current browser,
// but since that cookie is http-only, you have to go through the Rails server.
// Alternatively, you could create a logout page in ERB and ask users to push the
// logout button there. This would make CSRF and cookie management easier.
export async function handleLogoutAction() {
  const {csrfToken} = (await fetchDataFromRailsForServerWithSessionAuth("/csrf_token")).data
  const {headers} = await fetchDataFromRailsForServerWithSessionAuth("/session", {method: "DELETE", csrfToken: csrfToken})

  await transferSetCookieHeaders(headers)

  redirect(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/session/new`)
}

// Receives headers from a response from the Rails server and transfers the
// Set-Cookie headers to the current browser.
async function transferSetCookieHeaders(headers: Headers) {
  const incomingCookies = headers.getSetCookie()
  const cookieStore = await cookies()
  incomingCookies.forEach((cookie) => {
    const parsedCookie = parseSetCookieNameValue(cookie)
    if (parsedCookie) {
      cookieStore.set(parsedCookie.name, parsedCookie.value)
    }
  })
}

function parseSetCookieNameValue(setCookie: string) {
  const [nameValue] = setCookie.split(";");
  const equalsIndex = nameValue.indexOf("=");

  if (equalsIndex === -1) {
    return null;
  }

  return {
    name: nameValue.slice(0, equalsIndex).trim(),
    value: nameValue.slice(equalsIndex + 1).trim(),
  };
}

