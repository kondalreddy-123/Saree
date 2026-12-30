import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Storefront error boundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="empty-state page-shell">
          <h1>Something went wrong</h1>
          <p>
            We ran into an unexpected display issue. Please reload the page or
            return to the storefront home.
          </p>
          <a href="/" className="button button-dark">
            Return home
          </a>
        </main>
      );
    }

    return this.props.children;
  }
}
