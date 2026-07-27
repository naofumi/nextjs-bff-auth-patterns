import {Link, useParams} from "react-router-dom"
import LoaderScreen from "../../components/LoaderScreen"
import {useDataFetch} from "../../utilities/hooks"

export type Post = {
  id: number
  title: string
  body: string
  createdAt: string
}

export function PostPage() {
  const {postId} = useParams()
  const post = useDataFetch<Post>(`/posts/${postId}`)

  if (!post) return <LoaderScreen />

  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        Rails React with Session Auth
      </h1>
      <h2 className="head2 mt-6">Post Detail</h2>

      <div className="controls-box">
        <div><Link className="link link--primary link--back" to="/posts">Posts一覧に戻る</Link></div>
        <div><Link to={`/posts/${post.id}/edit`} className="link link--primary">編集する</Link></div>
      </div>

      <div className="attributes-grid mt-6">
        <div className="attributes-grid__label">ID:</div>
        <div className="attributes-grid__value">{post.id}</div>
        <div className="attributes-grid__label">Title:</div>
        <div className="attributes-grid__value"><Link to={`/posts/${post.id}/edit`} className="link--plain"><span className="inputable">{post.title}</span></Link></div>
        <div className="attributes-grid__label">Created At:</div>
        <div className="attributes-grid__value">
          {new Date(post.createdAt).toLocaleString()}
        </div>
        <div className="attributes-grid__label">Body:</div>
        <div className="attributes-grid__value"><Link to={`/posts/${post.id}/edit`} className="link--plain"><span className="inputable">{post.body}</span></Link></div>
      </div>
    </main>
  )
}
