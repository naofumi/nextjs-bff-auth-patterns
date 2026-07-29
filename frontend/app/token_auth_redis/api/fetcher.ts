import "server-only"

import {getAuthTokenRedis} from "@/app/token_auth_redis/_utilities/authentication"

const HOST = process.env.BACKEND_INTERNAL_HOST || process.env.NEXT_PUBLIC_BACKEND_HOST

type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  token?: string
  body?: Body
  json?: boolean
  skipAuthorization?: boolean
}

type Body = string | FormData | null

export async function fetchDataFromRailsForRouteHandlerWithToken(path: string, options: Options = {} ) {
  return await fetch(`${HOST}${path}`,
    (await fetchOptions(options))
  );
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
    const authToken = await getAuthTokenRedis();
    optionsForFetch.headers = {...optionsForFetch.headers, authorization: `Bearer ${authToken}`}
  }
  if (options.body) {
    optionsForFetch.body = options.body
  }
  if (options.json !== false) {
    optionsForFetch.headers = {...optionsForFetch.headers, "Content-Type": "application/json"}
  }

  return optionsForFetch
}
