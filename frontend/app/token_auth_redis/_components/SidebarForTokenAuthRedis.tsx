import Link from "next/link"
import type {Me, Selected} from "@/app/_components/SidebarContent"
import SidebarContent from "@/app/_components/SidebarContent"
import {handleTokenAuthRedisLogoutAction} from "@/app/token_auth_redis/session/server_actions"

export default function SidebarForTokenAuthRedis({me, selected}: { me: Me | null, selected: Selected }) {
  return (<div className="auth-banner auth-banner--token-redis">
    <SidebarContent selected={selected}>
      <div className="session-info session-info--token-redis">
        <div className="session-info__auth_type">
          Token Auth Redis
        </div>
        {me
          ? <>
            <div className="session-info__user-info">
              {me.email}
            </div>
            <form action={handleTokenAuthRedisLogoutAction}>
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
