"use client"

import {useMe} from "@/app/token_auth/client_fetch/hooks"
import {redirect} from "next/navigation"
import {fetchDataFromRouteHandlerForClient} from "@/app/token_auth/client_fetch/fetcher"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostNewPageContent from "@/app/_components/PostNewPageContent"

export default function PostNew() {
  const me = useMe()

  async function handlePostCreate(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = formData.get("title")
    const body = formData.get("body")

    const {data}: { data: { id: string } | null } = await fetchDataFromRouteHandlerForClient(`/posts`, {
      method: "POST",
      body: JSON.stringify({post: {title, body}}),
    })

    redirect(`/token_auth/client_fetch/posts/${data?.id}`)
  }

  if (!me) {
    return <LoaderScreen/>
  }

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_client_fetch"/>
      <PostNewPageContent post={null}
                          title="Client Fetch with Browser-Held Token Proxy"
                          pathPrefix="/token_auth/client_fetch"
                          handlerType="onSubmit"
                          formHandler={handlePostCreate}/>
    </>
  )
}
