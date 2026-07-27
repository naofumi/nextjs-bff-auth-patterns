import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { fetchPosts } from "../api/posts"
import type { Post } from "../types/Post"
import LoaderScreen from "../components/LoaderScreen"

export function PostsPage() {
  const [posts, setPosts] = useState<Post[]>()
  const [error, setError] = useState<string>()

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : "Unable to load posts")
      })
  }, [])

  if (!posts) return <LoaderScreen />

  return (
    <main className="main">
      <h1 className="head1 head1--technology">
        Rails React SPA with Session Auth
      </h1>
      <p className="subtitle">
        Authentication using Rails session cookies.
      </p>

      <h2 className="head2 mt-6">Posts</h2>

      {error ? (
        <p role="alert">{error}</p>
      ) : (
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
      )}
    </main>
  )
}
