/*! European Union Public License version 1.2 !*/
/*! Copyright © 2025 Rick Beerendonk          !*/

import { createRoot } from 'react-dom/client';

import ErrorBoundary from './ErrorBoundary.jsx';
import GreetingEditor from './GreetingEditor.jsx';
import './oblicum.css';

const root = createRoot(document.getElementById('root'), {
  onCaughtError(error, errorInfo) {
    console.group('onCaughtError');
    console.table(error);
    //console.log('error.message:', error.message);
    //console.log('error.stack:', error.stack);
    console.table(errorInfo);
    //console.log('errorInfo.componentStack:', errorInfo.componentStack);
    console.groupEnd();
  },
  onUncaughtError(error, errorInfo) {
    console.group('onUncaughtError');
    console.table(error);
    //console.log('error.message:', error.message);
    //console.log('error.stack:', error.stack);
    console.table(errorInfo);
    //console.log('errorInfo.componentStack:', errorInfo.componentStack);
    //console.log('errorInfo.errorBoundary:', errorInfo.errorBoundary);
    console.groupEnd();
  }
});
root.render(
  <ErrorBoundary
    onError={(error, info) => {
      console.log(
        `onError() was called with error "${
          error.message
        }" and with info ${JSON.stringify(info)}`
      );
    }}
    renderError={error => (
      <div style={{ color: 'red' }}>
        <h1>{error.message}</h1>
        <pre>{error.stack}</pre>
      </div>
    )}
  >
    <GreetingEditor />
  </ErrorBoundary>
);
