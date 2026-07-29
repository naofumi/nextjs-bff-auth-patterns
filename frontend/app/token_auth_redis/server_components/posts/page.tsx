import PostsPageContent from "@/app/_components/PostsPageContent"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"
import {
  fetchDataFromRailsForServerWithTokenAuthRedis
} from "@/app/token_auth_redis/server_components/fetcher"

type Posts = {
  id: number;
  title: string;
  createdAt: string;
}[]

type Me = {
  id: number
  email: string
  name: string
}

export default async function PostsPage() {
  const posts: Posts = (await fetchDataFromRailsForServerWithTokenAuthRedis("/posts")).data
  const me: Me = (await fetchDataFromRailsForServerWithTokenAuthRedis("/me")).data

  return <>
    <SidebarForTokenAuthRedis me={me} selected="token_auth_redis_server_components"/>
    <PostsPageContent posts={posts}
                      description="Next.js stores the Rails token server-side (Redis) and relays it to Rails in the Authorization header."
                      title="Server Components with Server-Held Token Proxy"
                      pathPrefix="/token_auth_redis/server_components" />
  </>
}
