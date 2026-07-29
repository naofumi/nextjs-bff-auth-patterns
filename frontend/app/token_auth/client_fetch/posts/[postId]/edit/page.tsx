"use client"

import {useMe, usePost} from "@/app/token_auth/client_fetch/hooks"
import {use} from "react"
import {redirect} from "next/navigation"
import {fetchDataFromRouteHandlerForClient} from "@/app/token_auth/client_fetch/fetcher"
import PostEditPageContent from "@/app/_components/PostEditPageContent"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import LoaderScreen from "@/app/_components/LoaderScreen"

export default function PostEdit({params}: { params: Promise<{ postId: string }> }) {
  const {postId} = use(params)
  const post = usePost(Number(postId));
  const me = useMe();

  async function handlePostUpdate(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = formData.get("title") as string
    const body = formData.get("body") as string
    const postId = formData.get("postId") as string

    await fetchDataFromRouteHandlerForClient(`/posts/${postId}`, {
      method: "PATCH",
      body: JSON.stringify({post: {title, body}}),
    })

    redirect(`/token_auth/client_fetch/posts/${postId}`)
  }

  if (!me || !post) { return <LoaderScreen /> }

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_client_fetch"/>
      <PostEditPageContent post={post}
                           title="Client Fetch with Browser-Held Token Proxy"
                           pathPrefix="/token_auth/client_fetch"
                           handlerType="onSubmit"
                           formHandler={handlePostUpdate} />
    </>
  );
}
