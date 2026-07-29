"use client";

import {use} from "react";
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {useMe, usePost} from "@/app/session_auth/client_fetch/posts/hooks"
import LoaderScreen from "@/app/_components/LoaderScreen"
import PostPageContent from "@/app/_components/PostPageContent"

export default function Post({params}: { params: Promise<{ postId: string }> }) {
  const {postId} = use(params)
  const post = usePost(Number(postId));
  const me = useMe();

  if (!me || !post) {
    return <LoaderScreen />
  }

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_client_fetch"/>
      <PostPageContent post={post}
                       title="Client Fetch with Session Cookie Proxy"
                       pathPrefix="/session_auth/client_fetch"/>
    </>
  );
}
