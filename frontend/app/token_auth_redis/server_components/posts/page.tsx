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
                      description="Tokens stored inside Redis are attached authorization headers for requests to Rails."
                      title="Server Components with Token Auth – Redis"
                      pathPrefix="/token_auth_redis/server_components" />
  </>
}
