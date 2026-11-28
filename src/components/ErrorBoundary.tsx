import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('VIRALMEDIA render error:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center">
          <h1 className="font-body text-4xl font-medium text-foreground">
            Something went <span className="font-accent italic">wrong</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            An unexpected error occurred. Please refresh the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-background"
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
