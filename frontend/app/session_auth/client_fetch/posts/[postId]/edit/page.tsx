"use client"

import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {use} from "react"
import {useMe, usePost} from "@/app/session_auth/client_fetch/posts/hooks"
import {redirect} from "next/navigation"
import {fetchFromRailsForClient} from "@/app/session_auth/client_fetch/fetcher"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostEditPageContent from "@/app/_components/PostEditPageContent"

export default function PostEdit({params}: { params: Promise<{ postId: string }> }) {
  const {postId} = use(params)
  const post = usePost(Number(postId));
  const me = useMe();

  if (!me || !post) {
    return <LoaderScreen/>
  }

  async function handleSubmitActionForClientFetch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const postId = formData.get("postId")
    const title = formData.get("title")
    const body = formData.get("body")

    const {csrfToken} = (await fetchFromRailsForClient<{csrfToken: string}>("/csrf_token")).data!

    await fetchFromRailsForClient(`/posts/${postId}`, {
      method: "PATCH",
      csrfToken,
      body: JSON.stringify({title, body}),
      json: true,
    })

    redirect(`/session_auth/client_fetch/posts/${postId}`)
  }

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_client_fetch"/>
      <PostEditPageContent post={post}
                           title="Client Fetch with Session Cookie Proxy"
                           pathPrefix="/session_auth/client_fetch"
                           handlerType="onSubmit"
                           formHandler={handleSubmitActionForClientFetch} />
    </>
  );
}
