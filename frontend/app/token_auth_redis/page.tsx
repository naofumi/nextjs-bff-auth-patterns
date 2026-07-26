import {redirect} from "next/navigation"

export default function NextAuth() {
  redirect("/token_auth/session/new")
}
