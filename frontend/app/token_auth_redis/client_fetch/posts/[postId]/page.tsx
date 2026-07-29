"use client";
import {use} from "react";
import {useMe, usePost} from "@/app/token_auth_redis/client_fetch/hooks"
import PostPageContent from "@/app/_components/PostPageContent"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import LoaderScreen from "@/app/_components/LoaderScreen"

export default function Post({params}: {params: Promise<{postId: string}>}) {
  const {postId} = use(params)
  const post = usePost(Number(postId));
  const me = useMe();

  if (!me || !post) { return <LoaderScreen /> }

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_redis_client_fetch"/>
      <PostPageContent post={post}
                       title="Client Fetch with Server-Held Token Proxy"
                       pathPrefix="/token_auth_redis/client_fetch"/>
    </>
  );
}
