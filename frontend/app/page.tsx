import {redirect} from "next/navigation"

export default function Home() {
  redirect("/session_auth/server_components/posts")
  return
}
