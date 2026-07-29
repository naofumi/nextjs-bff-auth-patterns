import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import {handleSubmitActionWithSessionAuth} from "@/app/session_auth/server_components/posts/server_actions"
import PostEditPageContent from "@/app/_components/PostEditPageContent"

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

export default async function PostEdit({params}: { params: Promise<{ postId: string }> }) {
  const {postId} = await params;
  const post: Post = (await fetchDataFromRailsForServerWithSessionAuth(`/posts/${postId}`)).data
  const me: Me = (await fetchDataFromRailsForServerWithSessionAuth("/me")).data

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_server_components"/>
      <PostEditPageContent post={post}
                           title="Server Components with Session Cookie Proxy"
                           pathPrefix="/session_auth/server_components"
                           handlerType="action"
                           formHandler={handleSubmitActionWithSessionAuth} />
    </>
  );
}
