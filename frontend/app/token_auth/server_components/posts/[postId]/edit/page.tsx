import {updatePostActionWithTokenAuth} from "@/app/token_auth/server_components/posts/actions"
import PostEditPageContent from "@/app/_components/PostEditPageContent"
import {fetchDataFromRailsForServerWithTokenAuth} from "@/app/token_auth/server_components/fetcher"
import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"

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
  const {postId} = await params
  const post: Post = (await fetchDataFromRailsForServerWithTokenAuth(`/posts/${postId}`)).data
  const me: Me = (await fetchDataFromRailsForServerWithTokenAuth("/me")).data

  return (
    <>
      <SidebarForTokenAuth me={me} selected="token_auth_server_components"/>
      <PostEditPageContent post={post}
                           title="Server Components with Browser-Held Token Proxy"
                           pathPrefix="/token_auth/server_components"
                           handlerType="action"
                           formHandler={updatePostActionWithTokenAuth} />
    </>
  );
}
