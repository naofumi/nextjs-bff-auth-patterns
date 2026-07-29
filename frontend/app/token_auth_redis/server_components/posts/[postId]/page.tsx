import PostPageContent from "@/app/_components/PostPageContent"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"
import {
  fetchDataFromRailsForServerWithTokenAuthRedis
} from "@/app/token_auth_redis/server_components/fetcher"

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

type Me = {
  id: number
  email: string
  name: string
  createdAt: string
}

export default async function Post({params}: {params: Promise<{postId: string}>}) {
  const {postId} = await params
  const post: Post = (await fetchDataFromRailsForServerWithTokenAuthRedis(`/posts/${postId}`)).data
  const me: Me = (await fetchDataFromRailsForServerWithTokenAuthRedis("/me")).data

  return (
    <>
      <SidebarForTokenAuthRedis me={me} selected="token_auth_redis_server_components"/>
      <PostPageContent post={post}
                       title="Server Components with Server-Held Token Proxy"
                       pathPrefix="/token_auth_redis/server_components"/>
    </>
  );
}
