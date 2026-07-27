import {useEffect, useState} from "react"
import {fetchGet, fetchNonGet, Method} from "./fetcher"

export function useHandleSubmit() {
  const [error, setError] = useState<Error | null>(null)

  if (error) throw error

  async function submitForm(
    event: React.SubmitEvent<HTMLFormElement>,
    action: string,
    method: Method,
    bodyBuilder: (formData: FormData) => object
  ) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const body = bodyBuilder(formData)

    try {
      return await fetchNonGet(action, method, body)
    } catch (reason: unknown) {
      setError(
        reason instanceof Error
          ? reason
          : new Error("Unable to submit the form"),
      )
    }
  }

  return submitForm
}

export function useDataFetch<T>(url: string) {
  const [data, setData] = useState<T>()
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    setData(undefined)
    setError(null)

    fetchGet<T>(url)
      .then(setData)
      .catch((reason: unknown) => {
        setError(
          reason instanceof Error
            ? reason
            : new Error("Unable to load data"),
        )
      })
  }, [url])

  if (error) throw error

  return data
}
