"use client";
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {useMe, usePosts} from "@/app/session_auth/client_fetch/posts/hooks"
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
      <SidebarForSessionAuth me={me} selected="session_auth_client_fetch"/>
      <PostsPageContent posts={posts}
                        title="Client Fetch with Session Cookie Proxy"
                        description="Browser directly sends client-side requests to Rails with the session cookie."
                        pathPrefix="/session_auth/client_fetch" />
    </>
  );
}
