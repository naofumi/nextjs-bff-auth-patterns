import SidebarForTokenAuth from "@/app/session_auth/_components/SidebarForSessionAuth"
import InitializeRailsSession from "@/app/session_auth/_components/InitializeRailsSession"
import {handleSessionAuthLoginAction} from "@/app/session_auth/session/server_actions"

export default function NextWithAuthPage() {
  return (<>
    <SidebarForTokenAuth me={null} selected="session_auth_server_components"/>
    <InitializeRailsSession>
      <main className="main login-page">
        <div className="card w-md mx-auto">
          <h1 className="head1">Login <span className="head1--technology">for Token Auth</span></h1>

          <form action={handleSessionAuthLoginAction}>
            <div className="attributes-grid mt-6">
              <label htmlFor="email" className="attributes-grid__label">Email</label>
              <input type="text" name="email" className="input attributes-grid__value"/>
              <label htmlFor="password" className="attributes-grid__label">Password</label>
              <input type="password" name="password" className="input attributes-grid__value"/>
            </div>

            <div className="controls-box mt-6">
              <div></div>
              <button type="submit" className="btn btn--sm btn--primary">ログイン</button>
            </div>
          </form>
        </div>
      </main>
    </InitializeRailsSession>
  </>)
}
