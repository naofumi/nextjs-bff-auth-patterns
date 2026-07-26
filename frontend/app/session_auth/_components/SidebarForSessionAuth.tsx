import Link from "next/link"
import {handleLogoutAction} from "@/app/session_auth/_server_actions/handleLogoutAction"
import type {Me, Selected} from "@/app/_components/SidebarContent"
import SidebarContent from "@/app/_components/SidebarContent"

export default function SidebarForSessionAuth({me, selected}: { me: Me | null, selected: Selected }) {
  return (
    <div className="auth-banner auth-banner--session-auth">
      <SidebarContent selected={selected}>
        <div className="session-info session-info--session-auth">

          <div className="session-info__auth_type">
            Session Auth
          </div>
          {me
            ? <>
              <div className="session-info__user-info">
                {me.email}
              </div>
              <form action={handleLogoutAction}>
                <input type="hidden" name="_method" value="DELETE"/>

                <button type="submit" className="btn btn--primary btn--sm">ログアウト</button>
              </form>
            </>
            : <Link href={`${process.env.NEXT_PUBLIC_BACKEND_HOST}/session/new`}
                    className="btn btn--primary btn--sm">ログイン</Link>
          }
        </div>
      </SidebarContent>
    </div>)
}
