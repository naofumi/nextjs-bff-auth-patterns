import 'client-only'
import type {ApiResponse} from "@/app/_hooks/useApiData"

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

type Options = {
  method?: Method
  contentType?: "application/json" | "multipart/form-data" | "application/x-www-form-urlencoded"
  body?: BodyInit | null
  json?: boolean
}

// Send a request to the Route Handler in Next.js
export async function fetchDataFromRouteHandlerForClient<T>(
  path: string,
  options: Options = {}
): Promise<ApiResponse<T>> {
  const response = await fetch(`/token_auth_redis/api${path}`,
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
    method: options.method || "GET",
  }
  if (options.body) {
    optionsForFetch.body = options.body
  }
  if (options.json !== false) {
    optionsForFetch.headers = {...optionsForFetch.headers, "Content-Type": "application/json"}
  }
  return optionsForFetch
}
