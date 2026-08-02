"use client"

import {useMe} from "@/app/token_auth_redis/client_fetch/hooks"
import {redirect} from "next/navigation"
import {fetchDataFromRouteHandlerForClient} from "@/app/token_auth_redis/client_fetch/fetcher"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostNewPageContent from "@/app/_components/PostNewPageContent"
import {
  createPostActionWithTokenAuthRedis,
} from "@/app/token_auth_redis/server_components/posts/actions"

export default function PostNew() {
  const me = useMe();

  if (!me) {
    return <LoaderScreen/>
  }

  return (
    <>
      <SidebarForTokenAuthRedis me={me} selected="token_auth_redis_server_components"/>
      <PostNewPageContent post={null}
                          title="Server Components with Server-Held Token Proxy"
                          pathPrefix="/token_auth_redis/server_components"
                          handlerType="action"
                          formHandler={createPostActionWithTokenAuthRedis}/>
    </>
  );
}
