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
                        title="Client Fetch with Browser-Held Token Proxy"
                        description="Rails issues a bearer token stored in an HTTP-only browser cookie; Next.js Route Handlers relay it in the Authorization header."
                        pathPrefix="/token_auth/client_fetch" />
    </>
  );
}
