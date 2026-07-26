import {fetchDataFromRailsForServerWithTokenAuth} from "@/app/token_auth/server_components/fetcher"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import PostsPageContent from "@/app/_components/PostsPageContent"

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
  const posts: Posts = (await fetchDataFromRailsForServerWithTokenAuth("/posts")).data
  const me: Me = (await fetchDataFromRailsForServerWithTokenAuth("/me")).data

  return <>
    <SidebarForTokenAuth me={me} selected="token_auth_server_components"/>
    <PostsPageContent posts={posts}
                      description="Tokens stored inside cookies are attached to authorization headers for requests to Rails."
                      title="Server Components with Token Auth"
                      pathPrefix="/token_auth/server_components" />
  </>
}
