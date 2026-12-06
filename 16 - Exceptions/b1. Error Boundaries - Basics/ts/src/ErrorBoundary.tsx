/*! European Union Public License version 1.2 !*/
/*! Copyright © 2019 Rick Beerendonk          !*/

/* eslint no-console:"off" */

import React, { Component } from 'react';

interface Error {
  message?: string;
  stack?: string;
}

interface ErrorBoundaryState {
  error: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    // 1. No error yet: render the children
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // 2. A child threw: store the error
    // Called during "render" phase: No side-effects are allowed.
    // See: https://github.com/reactjs/reactjs.org/pull/1223/files

    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Called during "commit" phase: Side-effects are allowed.
    // Use for side-effects like logging.
    // See: https://github.com/reactjs/reactjs.org/pull/1223/files

    console.log(
      `componentDidCatch() was called with error "${
        error.message
      }" and with info ${JSON.stringify(info)}`
    );
  }

  render() {
    // 3. After an error: the fallback instead of the children
    if (this.state.error) {
      return (
        <div style={{ color: 'red' }}>
          <h1>{this.state.error.message}</h1>
          <pre>{this.state.error.stack}</pre>
        </div>
      );
    }

    // 4. No error: the children, unchanged
    return this.props.children;
  }
}

export default ErrorBoundary;
