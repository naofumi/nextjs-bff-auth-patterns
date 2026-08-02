"use client"

import {useMe} from "@/app/token_auth/client_fetch/hooks"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostNewPageContent from "@/app/_components/PostNewPageContent"
import {
  createPostActionWithTokenAuth,
} from "@/app/token_auth/server_components/posts/actions"

export default function PostNew() {
  const me = useMe()

  if (!me) {
    return <LoaderScreen/>
  }

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_server_components"/>
      <PostNewPageContent post={null}
                          title="Server Components with Browser-Held Token Proxy"
                          pathPrefix="/token_auth/server_components"
                          handlerType="action"
                          formHandler={createPostActionWithTokenAuth}/>
    </>
  )
}
