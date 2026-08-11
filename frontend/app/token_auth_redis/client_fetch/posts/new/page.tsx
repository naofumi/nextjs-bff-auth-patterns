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
    const title = formData.get('title') as string
    const body = formData.get('body') as string

    // Note that this request will send an empty Content-Type header and will not trigger
    // a CORS preflight request. This makes it susceptible to same-site, cross-origin CSRF attacks.
    const {data}: { data: { id: string } | null } = await fetchDataFromRouteHandlerForClient(`/posts`, {
      method: "POST",
      body: JSON.stringify({post: {title, body}}),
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
