import Link from "next/link"

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export default function PostPageContent(
  {post, title, pathPrefix}:
  {post: Post, title: string, pathPrefix: string}
) {
  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        {title}
      </h1>
      <h2 className="head2 mt-6">
        Post Detail
      </h2>

      <div className="controls-box">
        <div><Link href={`${pathPrefix}/posts`} className="link link--primary link--back">Posts一覧に戻る</Link></div>
        <div><Link href={`${pathPrefix}/posts/${post.id}/edit`} className="link link--primary">編集する</Link></div>
      </div>

      <div className="attributes-grid mt-6">
        <div className="attributes-grid__label">ID:</div>
        <div className="attributes-grid__value">{post.id}</div>
        <div className="attributes-grid__label">Title:</div>
        <div className="attributes-grid__value"><Link href={`${pathPrefix}/posts/${post.id}/edit`} className="link--plain"><span className="inputable">{post.title}</span></Link></div>
        <div className="attributes-grid__label">Create At:</div>
        <div className="attributes-grid__value">{new Date(post.createdAt).toLocaleString('ja')}</div>
        <div className="attributes-grid__label">Body:</div>
        <div className="attributes-grid__value"><Link href={`${pathPrefix}/posts/${post.id}/edit`} className="link--plain"><span className="inputable">{post.body}</span></Link></div>
      </div>
    </main>
  )
}
