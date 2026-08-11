import SidebarForTokenAuth from "@/app/token_auth/_components/SidebarForTokenAuth"
import {handleTokenAuthRedisLoginAction} from "@/app/token_auth_redis/session/server_actions"
import SidebarForTokenAuthRedis from "@/app/token_auth_redis/_components/SidebarForTokenAuthRedis"

export default async function NextWithAuthPage() {

  return (<>
    <SidebarForTokenAuthRedis me={null} selected="token_auth_redis_server_components"/>
    <main className="main login-page">
      <div className="card w-md mx-auto">
        <h1 className="head1">Login <span className="head1--technology">for Token Auth using Redis</span></h1>

        <form action={handleTokenAuthRedisLoginAction}>
        <div className="attributes-grid mt-6">
          <label htmlFor="email" className="attributes-grid__label">Email</label>
          <input type="text" name="email" className="input attributes-grid__value" />
          <label htmlFor="password" className="attributes-grid__label">Password</label>
          <input type="password" name="password" className="input attributes-grid__value" />
        </div>

        <div className="controls-box mt-6">
          <div></div>
          <button type="submit" className="btn btn--sm btn--primary">ログイン</button>
        </div>
        </form>
      </div>
    </main>
  </>)
}
