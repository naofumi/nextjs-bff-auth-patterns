"use client"

import {useEffect} from "react"

export default function InitializeRailsSession() {
  // On the initial browser load, Rails may not yet have set up a session.
  // This fetch will tell Rails to create a session which is relayed to the
  // browser in the Route Handler.
  // This should finish before a login form, for example, is submitted.
  useEffect(() => {
    void fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/csrf_token`, {
      credentials: "include",
    })
  }, [])

  return null
}
