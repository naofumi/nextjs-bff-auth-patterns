import Link from "next/link"

export type Me = {
  id: number,
  name: string,
  email: string,
}

export type Selected =
  'home'
  | 'session_auth_server_components'
  | 'session_auth_client_fetch'
  | 'token_auth_server_components'
  | 'token_auth_client_fetch'
  | 'token_auth_redis_server_components'
  | 'token_auth_redis_client_fetch'

export default function SidebarContent({selected, children}: { selected: Selected, children: React.ReactNode }) {
  return (<div className="sidebar">
    <nav className="top-navigation">
      <div className="top-navigation__section">
        <div className="top-navigation__section-title">Session Cookie Proxy</div>
        <a href={`${process.env.NEXT_PUBLIC_BACKEND_HOST}/posts`}
           className={`top-navigation__link top-navigation__link--session-auth`}>Rails (ERB)</a>
        <a href={`${process.env.NEXT_PUBLIC_BACKEND_HOST}/react/posts`}
           className={`top-navigation__link top-navigation__link--session-auth`}>Rails (React SPA)</a>
        <Link href="/session_auth/server_components/posts"
              className={`top-navigation__link top-navigation__link--session-auth ${selected === 'session_auth_server_components' ? 'top-navigation__link--selected' : ''}`}>Server
          Components</Link>
        <Link href="/session_auth/client_fetch/posts"
              className={`top-navigation__link top-navigation__link--session-auth ${selected === 'session_auth_client_fetch' ? 'top-navigation__link--selected' : ''}`}>Client
          Fetch (Direct)</Link>
      </div>
      <div className="top-navigation__section">
        <div className="top-navigation__section-title">Browser-Held Token Proxy</div>
        <Link href="/token_auth/server_components/posts"
              className={`top-navigation__link top-navigation__link--token-auth ${selected === 'token_auth_server_components' ? 'top-navigation__link--selected' : ''}`}>Server
          Components</Link>
        <Link href="/token_auth/client_fetch/posts"
              className={`top-navigation__link top-navigation__link--token-auth ${selected === 'token_auth_client_fetch' ? 'top-navigation__link--selected' : ''}`}>Client
          Fetch (via Route Handlers)</Link>
      </div>
      <div className="top-navigation__section">
        <div className="top-navigation__section-title">Server-Held Token Proxy</div>
        <Link href="/token_auth_redis/server_components/posts"
              className={`top-navigation__link top-navigation__link--token-auth-redis ${selected === 'token_auth_redis_server_components' ? 'top-navigation__link--selected' : ''}`}>Server
          Components</Link>
        <Link href="/token_auth_redis/client_fetch/posts"
              className={`top-navigation__link top-navigation__link--token-auth-redis ${selected === 'token_auth_redis_client_fetch' ? 'top-navigation__link--selected' : ''}`}>Client
          Fetch (via Route Handlers)</Link>
      </div>
      <div className="top-navigation__section top-navigation__section--danger">
        <div className="top-navigation__section-title top-navigation__section-title--danger">Evil</div>
        <a href="https://evil.app.localhost/"
           className={`top-navigation__link top-navigation__link--evil`}>CSRF Attack site</a>
      </div>
    </nav>
    <div className="px-2 w-full">
      {children}
    </div>
  </div>)

}
