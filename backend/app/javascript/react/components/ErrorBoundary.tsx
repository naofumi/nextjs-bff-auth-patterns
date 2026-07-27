import { Component, type ErrorInfo, type ReactNode } from "react"

type Props = {
  children: ReactNode
}

type State = {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    error: null,
  }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unexpected React error", error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="main">
          <h1 className="head1">Something went wrong</h1>
          <p className="subtitle mt-6">An unexpected error occurred.</p>
          <p className="mt-6">
            {this.state.error.message}
          </p>
        </main>
      )
    }

    return this.props.children
  }
}
