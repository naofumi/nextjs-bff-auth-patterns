import React from "react"
import { createRoot } from "react-dom/client"
import { App } from "./react/App"
import { ErrorBoundary } from "./react/components/ErrorBoundary"

const rootElement = document.getElementById("react-root")

if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>,
  )
}
