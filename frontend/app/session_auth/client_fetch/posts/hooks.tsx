import {useApiData} from "@/app/_hooks/useApiData"
import {fetchFromRailsForClient} from "@/app/session_auth/client_fetch/fetcher"

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

type Posts = {
  id: number;
  title: string;
  createdAt: string;
}[]

type Me = {
  id: number;
  email: string;
  name: string;
}

export function usePosts() {
  return useApiData<Posts>("/posts", fetchFromRailsForClient, `${process.env.NEXT_PUBLIC_BACKEND_HOST}/session/new`)
}

export function usePost(postId: number) {
  return useApiData<Post>(`/posts/${postId}`, fetchFromRailsForClient, `${process.env.NEXT_PUBLIC_BACKEND_HOST}/session/new`)
}

export function useMe() {
  return useApiData<Me>("/me", fetchFromRailsForClient, `${process.env.NEXT_PUBLIC_BACKEND_HOST}/session/new`)
}
