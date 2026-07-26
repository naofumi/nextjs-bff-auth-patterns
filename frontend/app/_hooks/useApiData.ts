import 'client-only'

import {useEffect, useState} from "react"
import {notFound, redirect} from "next/navigation"

export type ApiResponse<T> = {
  data: T | null
  headers: Headers
  status: number
}

export type Fetcher = <T>(path: string) => Promise<ApiResponse<T>>

type ApiState<T> = {
  data: T | null
  status: number | null
  error: Error | null
}

export function useApiData<T>(path: string, fetcher: Fetcher, loginUrl: string) {
  const [result, setResult] = useState<ApiState<T>>({
    data: null,
    status: null,
    error: null,
  })

  useEffect(() => {
    let ignoreResponses = false

    fetcher<T>(path)
      .then((response) => {
        if (ignoreResponses) { return }

        setResult({
          data: response.data,
          status: response.status,
          error: null,
        })
      })
      .catch((error: unknown) => {
        if (ignoreResponses) { return }

        setResult({
          data: null,
          status: null,
          error: error instanceof Error ? error : new Error("Request failed"),
        })
      })

    return () => {
      ignoreResponses = true
    }
  }, [path, fetcher])

  if (result.error) {
    throw result.error
  }

  if (result.status === 401) {
    redirect(loginUrl)
  }

  if (result.status === 404) {
    notFound()
  }

  if (result.status !== null && result.status !== 200) {
    throw new Error(`Unexpected status code: ${result.status}`)
  }

  return result.data
}
