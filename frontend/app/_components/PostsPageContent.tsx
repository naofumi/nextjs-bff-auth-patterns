import Link from "next/link"

type Post = {
  id: number
  title: string
  createdAt: string
}

export default function PostsPageContent(
  {posts, title, description, pathPrefix}:
  { posts: Post[], title: string, description: string, pathPrefix: string }
) {
  return <main className="main">
    <h1 className="head1 head1--technology">
      {title}
    </h1>
    <p className="subtitle mt-6">{description}</p>
    <h2 className="head2 mt-6">Posts</h2>

    <div className="controls-box">
      <div></div>
      <div><Link href={`${pathPrefix}/posts/new`} className="link link--primary">新規ページを作成</Link></div>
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
          <td>{new Date(post.createdAt).toLocaleString('ja')}</td>
          <td><Link href={`${pathPrefix}/posts/${post.id}`}
                    className="link link--primary">詳細</Link></td>
        </tr>
      ))}
      </tbody>
    </table>
  </main>

}
