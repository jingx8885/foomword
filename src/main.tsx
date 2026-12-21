import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans'
import '@fontsource/jersey-10/latin-400.css'
import App from './App'
import { locales } from './data/word'
import { localeRoot, readPage } from './routes'

const root = document.getElementById('root')!
if (location.pathname === '/') {
  try {
    const preference = JSON.parse(localStorage.getItem('foomword:language') ?? 'null')
    if (preference !== 'en' && locales.includes(preference)) {
      history.replaceState(history.state, '', localeRoot(preference) + location.search + location.hash)
    }
  } catch {}
}
const app = <App initial={readPage(location)} />
if (root.dataset.page === location.pathname && !location.hash && !location.search) hydrateRoot(root, app)
else createRoot(root).render(app)
