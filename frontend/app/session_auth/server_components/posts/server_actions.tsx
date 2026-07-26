"use server"

import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import {redirect} from "next/navigation"
import "server-only"

export async function handleSubmitActionWithSessionAuth(formData: FormData) {
  const postId = await submitUpdatePost(formData)
  redirect(`/session_auth/server_components/posts/${postId}`)
}

async function submitUpdatePost(formData: FormData) {
  const title = formData.get("title") as string
  const body = formData.get("body") as string
  const postId = formData.get("postId") as string

  // Next.js has build-in CSRF protection, but it only protects Next.js.
  // If the Rails API endpoint is callable from other hosts other than Next.js,
  // it still needs to have its own CSRF protection.
  //
  // The following is unnecessary if the Rails API endpoint is only callable from Next.js
  // and other trusted hosts.
  // Otherwise, you still need it.
  const {csrfToken} = (await fetchDataFromRailsForServerWithSessionAuth("/csrf_token")).data

  await fetchDataFromRailsForServerWithSessionAuth(`/posts/${postId}`, {
    method: "PATCH",
    csrfToken: csrfToken,
    body: JSON.stringify({
      post: {
        title, body
      }
    }), json: true
  })
  return postId
}
