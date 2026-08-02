"use client"

import {redirect} from "next/navigation"
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {useMe} from "@/app/session_auth/client_fetch/posts/hooks"
import {fetchFromRailsForClient} from "@/app/session_auth/client_fetch/fetcher"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostNewPageContent from "@/app/_components/PostNewPageContent"

export default function PostNew() {
  const me = useMe()

  async function handlePostCreate(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = formData.get("title")
    const body = formData.get("body")
    const {csrfToken} = (await fetchFromRailsForClient<{csrfToken: string}>("/csrf_token")).data!

    const {data}: {data: {id: string} | null} = await fetchFromRailsForClient("/posts", {
      method: "POST",
      csrfToken,
      body: JSON.stringify({
        post: {
          title, body
        }
      }),
      json: true,
    })

    redirect(`/session_auth/client_fetch/posts/${data?.id}`)
  }

  if (!me) {
    return <LoaderScreen/>
  }

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_client_fetch"/>
      <PostNewPageContent post={null}
                          title="Client Fetch with Session Cookie Proxy"
                          pathPrefix="/session_auth/client_fetch"
                          handlerType="onSubmit"
                          formHandler={handlePostCreate}/>
    </>
  )
}
