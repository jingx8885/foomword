import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from '../src/App'
import { pageMetadata } from '../src/metadata'
import { readPage } from '../src/routes'

export function renderPage(url: URL) {
  const initial = readPage(url)
  const html = renderToString(createElement(App, { initial }))
  return { initial, html, metadata: pageMetadata(initial.route, initial.lang, initial.search) }
}
