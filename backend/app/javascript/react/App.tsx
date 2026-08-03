import {BrowserRouter, Route, Routes} from "react-router-dom"
import {NotFoundPage} from "./pages/NotFoundPage"
import {PostPage} from "./pages/posts/PostPage"
import {PostsPage} from "./pages/posts/PostsPage"
import {PostEditPage} from "./pages/posts/PostEditPage"
import {PostNewPage} from "./pages/posts/PostNewPage"

export function App() {
  return (
    <BrowserRouter basename="/react">
      <Routes>
        <Route path="/posts" element={<PostsPage/>}/>
        <Route path="/posts/new" element={<PostNewPage/>}/>
        <Route path="/posts/:postId" element={<PostPage/>}/>
        <Route path="/posts/:postId/edit" element={<PostEditPage/>}/>
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}
