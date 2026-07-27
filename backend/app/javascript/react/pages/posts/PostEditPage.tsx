import {Link, useNavigate, useParams} from "react-router-dom"
import LoaderScreen from "../../components/LoaderScreen"
import {useHandleSubmit, useDataFetch} from "../../utilities/hooks"

export type Post = {
  id: number
  title: string
  body: string
  createdAt: string
}

export function PostEditPage() {
  const navigate = useNavigate()
  const {postId} = useParams()
  const post = useDataFetch<Post>(`/posts/${postId}`)
  const submitForm = useHandleSubmit()

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    submitForm(
      event,
      `/posts/${postId}`,
      "PATCH",
      (formData: FormData) => {
        const title = formData.get("title") as string
        const body = formData.get("body") as string
        return {title, body}
      }).then(
        () => navigate(`/posts/${postId}`
      )
    )
  }

  if (!postId) {
    throw new Error("Post ID is not specified")
  }

  if (!post) return <LoaderScreen/>

  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        Rails React with Session Auth
      </h1>
      <h2 className="head2 mt-6">Post Edit</h2>

      <div className="controls-box">
        <div></div>
        <div><Link to={`/posts/${post.id}`} className="link link--primary">編集を中止する</Link></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="attributes-grid mt-6">
          <div className="attributes-grid__label">ID:</div>
          <div className="attributes-grid__value">{post.id}</div>
          <div className="attributes-grid__label">Title:</div>
          <div className="attributes-grid__value"><input type="text" name="title" defaultValue={post.title}
                                                         className="input"/></div>
          <div className="attributes-grid__label">Created At:</div>
          <div className="attributes-grid__value">
            {new Date(post.createdAt).toLocaleString()}
          </div>
          <div className="attributes-grid__label">Body:</div>
          <div className="attributes-grid__value"><textarea defaultValue={post.body}
                                                            name="body"
                                                            className="input input--textarea"></textarea></div>
        </div>
        <div className="controls-box">
          <div></div>
          <div>
            <button type="submit" className="btn btn--primary">保存する</button>
          </div>
        </div>
      </form>
    </main>
  )
}
