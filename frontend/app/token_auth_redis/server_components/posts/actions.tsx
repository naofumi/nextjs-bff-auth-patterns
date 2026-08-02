"use server"

import {redirect} from "next/navigation"
import {
  fetchDataFromRailsForServerWithTokenAuthRedis
} from "@/app/token_auth_redis/server_components/fetcher"

export async function updatePostActionWithTokenAuthRedis(formData: FormData) {
  const title = formData.get("title") as string
  const body = formData.get("body") as string
  const postId = formData.get("postId") as string

  await fetchDataFromRailsForServerWithTokenAuthRedis(`/posts/${postId}`, {
    method: "PATCH",
    body: JSON.stringify({
      post: {
        title, body
      }
    }), json: true
  })

  redirect(`/token_auth_redis/server_components/posts/${postId}`)
}

export async function createPostActionWithTokenAuthRedis(formData: FormData) {
  const title = formData.get("title") as string
  const body = formData.get("body") as string

  const {data}: {data: {id: string}} = await fetchDataFromRailsForServerWithTokenAuthRedis(`/posts`, {
    method: "POST",
    body: JSON.stringify({
      post: {
        title, body
      }
    }), json: true
  })

  redirect(`/token_auth_redis/server_components/posts/${data.id}`)
}
