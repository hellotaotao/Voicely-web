import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { localeFromPath } from './locale'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <App locale={localeFromPath(window.location.pathname)} />
  </React.StrictMode>
)

// The production build ships the page already rendered (scripts/prerender.mjs); the dev server does not.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
