"use server"

import {redirect} from "next/navigation"
import {fetchDataFromRailsForServerWithTokenAuth} from "@/app/token_auth/server_components/fetcher"

export async function updatePostActionWithTokenAuth(formData: FormData) {
  const title = formData.get("title") as string
  const body = formData.get("body") as string
  const postId = formData.get("postId") as string

  await fetchDataFromRailsForServerWithTokenAuth(`/posts/${postId}`, {
    method: "PATCH",
    body: JSON.stringify({
      post: {
        title, body
      }
    }), json: true
  })

  redirect(`/token_auth/server_components/posts/${postId}`)
}

export async function createPostActionWithTokenAuth(formData: FormData) {
  const title = formData.get("title") as string
  const body = formData.get("body") as string

  const {data}: {data: {id: string}} = await fetchDataFromRailsForServerWithTokenAuth(`/posts`, {
    method: "POST",
    body: JSON.stringify({
      post: {
        title, body
      }
    }), json: true
  })

  redirect(`/token_auth/server_components/posts/${data.id}`)
}
