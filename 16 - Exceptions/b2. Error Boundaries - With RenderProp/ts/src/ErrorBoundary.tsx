/*! European Union Public License version 1.2 !*/
/*! Copyright © 2019 Rick Beerendonk          !*/

import React, { Component, type ReactNode } from 'react';

interface Error {
  message?: string;
  stack?: string;
}

interface ErrorBoundaryState {
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  renderError: (error: Error) => ReactNode;
  onError?: (error: Error, info: React.ErrorInfo) => void;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // Called during "render" phase: No side-effects are allowed.
    // Use to render a fallback UI (setState -> render()).
    // See: https://github.com/reactjs/reactjs.org/pull/1223/files

    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Called during "commit" phase: Side-effects are allowed.
    // Use for side-effects like logging.
    // See: https://github.com/reactjs/reactjs.org/pull/1223/files

    // Callback prop: the parent decides what to do with the error
    this.props.onError?.(error, info);
  }

  render() {
    if (this.state.error) {
      // Render prop: the parent decides what the fallback looks like
      return this.props.renderError(this.state.error);
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
