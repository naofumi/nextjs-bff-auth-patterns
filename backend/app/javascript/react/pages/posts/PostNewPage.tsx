import {Link, useNavigate, useParams} from "react-router-dom"
import LoaderScreen from "../../components/LoaderScreen"
import {useHandleSubmit, useDataFetch} from "../../utilities/hooks"

export type Post = {
  id: number
  title: string
  body: string
  createdAt: string
}

export function PostNewPage() {
  const navigate = useNavigate()
  const submitForm = useHandleSubmit()

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    submitForm(
      event,
      `/posts`,
      "POST",
      (formData: FormData) => {
        const title = formData.get("title") as string
        const body = formData.get("body") as string
        return {title, body}
      }).then(
        (resp) => resp?.json()
      ).then(post => navigate(`/posts/${post.id}`)
    )
  }

  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        Rails React with Session Auth
      </h1>
      <h2 className="head2 mt-6">Post Edit</h2>

      <div className="controls-box">
        <div></div>
        <div><Link to={`/posts`} className="link link--primary">登録を中止する</Link></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="attributes-grid mt-6">
          <div className="attributes-grid__label">Title:</div>
          <div className="attributes-grid__value"><input type="text" name="title"
                                                         className="input"/></div>
          <div className="attributes-grid__label">Body:</div>
          <div className="attributes-grid__value"><textarea name="body"
                                                            className="input input--textarea"></textarea></div>
        </div>
        <div className="controls-box">
          <div></div>
          <div>
            <button type="submit" className="btn btn--primary">登録する</button>
          </div>
        </div>
      </form>
    </main>
  )
}
