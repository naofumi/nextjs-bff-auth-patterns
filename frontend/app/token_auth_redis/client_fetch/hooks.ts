import 'client-only'
import {useApiData} from "@/app/_hooks/useApiData"
import {fetchDataFromRouteHandlerForClient} from "@/app/token_auth_redis/client_fetch/fetcher"

type Posts = {
  id: number;
  title: string;
  createdAt: string;
}[]

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

type Me = {
  id: number;
  name: string;
  email: string;
}

export function usePosts() {
  return useApiData<Posts>("/posts", fetchDataFromRouteHandlerForClient, "/token_auth_redis/session/new")
}

export function useMe() {
  return useApiData<Me>("/me", fetchDataFromRouteHandlerForClient, "/token_auth_redis/session/new")
}

export function usePost(postId: number) {
  return useApiData<Post>(`/posts/${postId}`, fetchDataFromRouteHandlerForClient, "/token_auth_redis/session/new")
}
