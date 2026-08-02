import {fetchDataFromRailsForServerWithSessionAuth} from "@/app/session_auth/server_components/fetcher"
import SidebarForSessionAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import PostNewPageContent from "@/app/_components/PostNewPageContent"
import {
  createPostActionWithSessionAuth,
} from "@/app/session_auth/server_components/posts/server_actions"

type Me = {
  id: number
  email: string
  name: string
  createdAt: string
}

export default async function PostNew() {
  const me: Me = (await fetchDataFromRailsForServerWithSessionAuth("/me")).data

  return (
    <>
      <SidebarForSessionAuth me={me} selected="session_auth_server_components"/>
      <PostNewPageContent post={null}
                          title="Server Components with Session Cookie Proxy"
                          pathPrefix="/session_auth/server_components"
                          handlerType="action"
                          formHandler={createPostActionWithSessionAuth}/>
    </>
  )
}
