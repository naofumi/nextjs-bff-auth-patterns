"use client";

import {useMe, usePosts} from "@/app/token_auth_redis/client_fetch/hooks"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"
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
      <SidebarForTokenAuthRedis me={me} selected="token_auth_redis_client_fetch"/>
      <PostsPageContent posts={posts}
                        title="Client Fetch with Server-Held Token Proxy"
                        description="Next.js stores the Rails token server-side (Redis). Next.js Route Handlers relay it to Rails in the Authorization header."
                        pathPrefix="/token_auth_redis/client_fetch" />
    </>
  );
}
