import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import PostPageContent from "@/app/_components/PostPageContent"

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

export default async function Post({params}: { params: Promise<{ postId: string }> }) {
  const {postId} = await params;
  const post: Post = (await fetchDataFromRailsForServerWithSessionAuth(`/posts/${postId}`)).data
  const me: Me = (await fetchDataFromRailsForServerWithSessionAuth("/me")).data

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_server_components"/>
      <PostPageContent post={post}
                       title="Server Components with Session Cookie Proxy"
                       pathPrefix="/session_auth/server_components"/>
    </>
  );
}
