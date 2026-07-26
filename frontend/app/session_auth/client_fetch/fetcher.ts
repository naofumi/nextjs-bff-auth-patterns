import "client-only"

import type {ApiResponse} from "@/app/_hooks/useApiData"

const HOST = process.env.NEXT_PUBLIC_BACKEND_HOST

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH"

type Options = {
  method?: Method
  csrfToken?: string
  body?: BodyInit | null
  json?: boolean
}

// Directly fetch from the Rails API server
export async function fetchFromRailsForClient<T>(
  path: string,
  options: Options = {}
): Promise<ApiResponse<T>> {
  const response = await fetch(`${HOST}${path}`,
    (await fetchOptions(options))
  );

  const text = await response.text();
  const contentType = response.headers.get("content-type")
  const data = contentType?.toLowerCase().includes("json") ? JSON.parse(text) as T : null

  return {data, headers: response.headers, status: response.status};
}

async function fetchOptions(options: Options) {
  const optionsForFetch: RequestInit = {
    headers: {
      accept: "application/json",
    },
    credentials: "include",
    method: options.method || "GET",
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
