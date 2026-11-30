import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Renders the landing page to HTML at build time, so crawlers that do not run JavaScript can read it. */
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}
