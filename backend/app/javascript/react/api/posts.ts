import type { Post } from "../types/Post"

const requestOptions = {
  credentials: "same-origin",
  headers: { Accept: "application/json" },
} satisfies RequestInit

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(path, requestOptions)

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }

  return response.json() as Promise<T>
}

export function fetchPosts() {
  return fetchJson<Post[]>("/posts.json")
}

export function fetchPost(postId: string) {
  return fetchJson<Post>(`/posts/${postId}.json`)
}
