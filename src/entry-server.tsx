import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Locale } from './locale'

/** Renders the landing page to HTML at build time, so crawlers that do not run JavaScript can read it. */
export function render(locale: Locale = 'en'): string {
  return renderToString(
    <React.StrictMode>
      <App locale={locale} />
    </React.StrictMode>,
  )
}

export { htmlLang, localePrefix, locales } from './locale'
export { siteCopy } from './siteCopy'
