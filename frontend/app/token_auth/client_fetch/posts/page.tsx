"use client";

import {useMe, usePosts} from "@/app/token_auth/client_fetch/hooks"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import PostsPageContent from "@/app/_components/PostsPageContent"
import LoaderScreen from "@/app/_components/LoaderScreen"

export default function ClientPostsPage() {
  const posts = usePosts()
  const me = useMe()

  if (!me || !posts) {
    return <LoaderScreen />
  }

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_client_fetch"/>
      <PostsPageContent posts={posts}
                        title="Client Fetch with Token Auth"
                        description="Browser requests pass through Route Handlers. Tokens stored inside cookies are attached to authorization headers before forwarding requests to Rails."
                        pathPrefix="/token_auth/client_fetch" />
    </>
  );
}
