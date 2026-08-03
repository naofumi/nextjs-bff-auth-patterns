"use client"

import {useEffect, useState} from "react"

export default function InitializeRailsSession({children}: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false)
  // On the initial browser load, Rails may not yet have an active session.
  // If this is the case, CSRF token confirmation may fail since the session will not contain the token.
  //
  // This fetch tells Rails to create a session and set the session cookie in the browser.
  useEffect(() => {
    void fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/csrf_token`, {
      credentials: "include",
    }).then(() => setInitialized(true))
  }, [])

  return initialized ? children : null
}
