import {Link} from "react-router-dom"
import LoaderScreen from "../../components/LoaderScreen"
import {useDataFetch} from "../../utilities/hooks"

export type Post = {
  id: number
  title: string
  createdAt: string
}

export function PostsPage() {
  const posts = useDataFetch<Post[]>("/posts")

  if (!posts) return <LoaderScreen/>

  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        Rails React SPA with Session Auth
      </h1>
      <p className="subtitle mt-6">
        React SPA Authentication using Rails sessions.
      </p>

      <h2 className="head2 mt-6">Posts</h2>

      <div className="controls-box">
        <div></div>
        <div><Link to={`/posts/new`} className="link link--primary">新規ポストを作成</Link></div>
      </div>

      <table className="table mt-6">
        <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Created At</th>
          <th></th>
        </tr>
        </thead>
        <tbody>
        {posts.map((post) => (
          <tr key={post.id}>
            <td>{post.id}</td>
            <td>{post.title}</td>
            <td>{new Date(post.createdAt).toLocaleString()}</td>
            <td>
              <Link className="link link--primary" to={`/posts/${post.id}`}>
                詳細
              </Link>
            </td>
          </tr>
        ))}
        </tbody>
      </table>
    </main>
  )
}
