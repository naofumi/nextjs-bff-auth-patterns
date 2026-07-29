import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import PostsPageContent from "@/app/_components/PostsPageContent"

type Post = {
  id: number
  title: string
  body: string
  createdAt: string
}

type Me = {
  id: number
  email: string
  name: string
}

export default async function PostsPage() {
  const posts: Post[] = (await fetchDataFromRailsForServerWithSessionAuth("/posts")).data;
  const me: Me = (await fetchDataFromRailsForServerWithSessionAuth("/me")).data;

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_server_components"/>
      <PostsPageContent posts={posts}
                        title="Server Components with Session Cookie Proxy"
                        description="Rails owns the session; Next.js forwards the Rails session cookie unchanged."
                        pathPrefix="/session_auth/server_components" />
    </>
  );
}
