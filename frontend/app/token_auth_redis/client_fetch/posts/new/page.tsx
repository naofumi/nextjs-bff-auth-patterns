"use client"

import {useMe} from "@/app/token_auth_redis/client_fetch/hooks"
import {redirect} from "next/navigation"
import {fetchDataFromRouteHandlerForClient} from "@/app/token_auth_redis/client_fetch/fetcher"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostNewPageContent from "@/app/_components/PostNewPageContent"

export default function PostNew() {
  const me = useMe();

  async function handlePostCreate(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const {data}: { data: { id: string } | null } = await fetchDataFromRouteHandlerForClient(`/posts`, {
      method: "POST",
      body: formData,
      json: false,
    })

    redirect(`/token_auth_redis/client_fetch/posts/${data?.id}`)
  }

  if (!me) {
    return <LoaderScreen/>
  }

  return (
    <>
      <SidebarForTokenAuthRedis me={me} selected="token_auth_redis_client_fetch"/>
      <PostNewPageContent post={null}
                          title="Client Fetch with Server-Held Token Proxy"
                          pathPrefix="/token_auth_redis/client_fetch"
                          handlerType="onSubmit"
                          formHandler={handlePostCreate}/>
    </>
  );
}
