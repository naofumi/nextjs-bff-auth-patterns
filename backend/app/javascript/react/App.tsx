import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { PostPage } from "./pages/PostPage"
import { PostsPage } from "./pages/PostsPage"

export function App() {
  return (
    <BrowserRouter basename="/react">
      <Routes>
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/posts/:postId" element={<PostPage />} />
        <Route path="*" element={<Navigate replace to="/posts" />} />
      </Routes>
    </BrowserRouter>
  )
}
