import Link from "next/link"
import {SubmitEventHandler} from "react"

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

type CommonProps = {
  post: Post
  pathPrefix: string
  title: string
}

type Props = CommonProps & ({
  handlerType: "action"
  formHandler: (formData: FormData) => void | Promise<void>
} | {
  handlerType: "onSubmit"
  formHandler: SubmitEventHandler<HTMLFormElement>
})

export default function PostEditPageContent(
  {post, title, pathPrefix, handlerType, formHandler}: Props) {
  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        {title}
      </h1>

      <h2 className="head2 mt-6">Post Edit</h2>

      <div className="controls-box">
        <div></div>
        <div><Link href={`${pathPrefix}/posts/${post.id}`} className="link link--primary">編集を中止する</Link></div>
      </div>

      <form
        {...(handlerType === "action"
          ? {action: formHandler}
          : {onSubmit: formHandler})}
      >
        <div className="attributes-grid mt-6">
          <div className="attributes-grid__label">ID:</div>
          <div className="attributes-grid__value">{post.id}</div>
          <input type="hidden" name="postId" value={post.id}/>
          <div className="attributes-grid__label">Title:</div>
          <div className="attributes-grid__value"><input type="text" name="title"defaultValue={post.title} className="input"/>
          </div>
          <div className="attributes-grid__label">Create At:</div>
          <div className="attributes-grid__value">{new Date(post.createdAt).toLocaleString('ja')}</div>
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
