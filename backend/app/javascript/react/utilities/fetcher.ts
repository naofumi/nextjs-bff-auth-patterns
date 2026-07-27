function csrfToken() {
  return document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')!.content
}

export async function fetchGet<T>(path: string): Promise<T> {
  return fetch(path, {
    credentials: "same-origin",
    headers: { Accept: "application/json" },
  }).then(response => {
    if (response.status === 401) {
      document.location.href = "/sessions/new"
    }
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`)
    }
    return response.json() as Promise<T>
  })
}

export type Method = "POST" | "PATCH" | "DELETE"

export function fetchNonGet<T>(url: string, method: Method, body: T) {
  return fetch(url, {
    method,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "X-CSRF-Token": csrfToken(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  }).then(response => {
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`)
    }
    return response
  })
}
