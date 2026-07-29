import "server-only"
import {notFound, redirect} from "next/navigation"
import {authTokenRedisOrRedirectToLogin} from "@/app/token_auth_redis/_utilities/authentication"

const HOST = process.env.BACKEND_INTERNAL_HOST || process.env.NEXT_PUBLIC_BACKEND_HOST

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH"

type Options = {
  method?: Method
  body?: Body
  json?: boolean
  skipAuthorization?: boolean
}

type Body = string | FormData | null

export async function fetchDataFromRailsForServerWithTokenAuthRedis(path: string, options: Options = {}) {
  const response = await fetch(`${HOST}${path}`,
    (await fetchOptions(options))
  );

  if (response.status === 401) { redirect("/token_auth_redis/session/new") }
  if (response.status === 404) { notFound() }

  const text = await response.text();
  if (!text) { return {data: null, headers: response.headers, status: response.status} }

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

  if (!options.skipAuthorization) {
    const authToken = await authTokenRedisOrRedirectToLogin();
    optionsForFetch.headers = {...optionsForFetch.headers, authorization: `Bearer ${authToken}`}
  }
  if (options.body) {
    optionsForFetch.body = options.body
  }
  if (options.json) {
    optionsForFetch.headers = {...optionsForFetch.headers, "Content-Type": "application/json"}
  }

  return optionsForFetch
}
