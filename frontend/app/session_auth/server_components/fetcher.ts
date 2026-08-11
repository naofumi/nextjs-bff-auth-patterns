import "server-only"
import {headers} from "next/headers"
import {notFound, redirect} from "next/navigation"
import {NextResponse} from "next/server"

const HOST = process.env.BACKEND_INTERNAL_HOST || process.env.NEXT_PUBLIC_BACKEND_HOST

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH"

type Options = {
  method?: Method
  csrfToken?: string
  body?: Body
  json?: boolean
  skipAuthorization?: boolean
}

type Body = string | FormData | null

export async function fetchDataFromRailsForServerWithSessionAuth(path: string, options: Options = {}) {
  const response = await fetch(`${HOST}${path}`,
    (await fetchOptions(options))
  );

  if (response.status === 401) {
    redirect(`/session_auth/session/new`)
  }
  if (response.status === 404) {
    notFound()
  }

  const text = await response.text();

  if (!text) {
    return {data: null, headers: response.headers, status: response.status}
  }

  return {data: JSON.parse(text), headers: response.headers, status: response.status};
}

async function fetchOptions(options: Options) {
  const optionsForFetch: RequestInit = {
    headers: {
      accept: "application/json",
      "x-forwarded-proto": "https",
    },
    method: options.method || "GET",
  }

  // Browser cookies are retrieved in the `cookie` variable and transferred
  // to the `optionsForFetch.headers` object so that they will be sent in the
  // request to the Rails server.
  const cookie = (await headers()).get("cookie");
  if (cookie) {
    optionsForFetch.headers = {...optionsForFetch.headers, cookie: cookie}
  }

  if (options.csrfToken) {
    optionsForFetch.headers = {...optionsForFetch.headers, "X-CSRF-Token": options.csrfToken}
  }
  if (options.body) {
    optionsForFetch.body = options.body
  }
  if (options.json) {
    optionsForFetch.headers = {...optionsForFetch.headers, "Content-Type": "application/json"}
  }

  return optionsForFetch
}
