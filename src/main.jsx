import * as Sentry from "@sentry/react";
Sentry.init({
  dsn: "https://d4b34a647765e984daa1bffce91452d6@o4512579525083136.ingest.us.sentry.io/4512579946479616",
});

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//     // <RouterProvider router={router} />
//     <StrictMode>
//       <App />
//     </StrictMode>
// )


const container = document.getElementById("root");
// React 19+ reports errors through these hooks
const root = createRoot(container, {
  // Called when an error is thrown and not caught by an ErrorBoundary
  onUncaughtError: Sentry.reactErrorHandler((error, errorInfo) => {
    console.warn("Uncaught error", error, errorInfo.componentStack);
  }),
  // Called when React catches an error in an ErrorBoundary
  onCaughtError: Sentry.reactErrorHandler(),
  // Called when React automatically recovers from errors
  onRecoverableError: Sentry.reactErrorHandler(),
});
root.render(
  <StrictMode>
    <App />
  </StrictMode>
)
