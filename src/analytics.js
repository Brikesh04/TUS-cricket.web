// Umami: cookie-free visitor stats, loaded only after the visitor accepts in the consent banner.
// Off unless VITE_UMAMI_WEBSITE_ID is set (in Netlify's environment variables), and never on localhost.
import { getConsent } from './consent'

const WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID
const SCRIPT_SRC = import.meta.env.VITE_UMAMI_SRC || 'https://cloud.umami.is/script.js'
let loaded = false

const load = () => {
  if (loaded || !WEBSITE_ID || ['localhost', '127.0.0.1'].includes(window.location.hostname)) return
  loaded = true
  const script = document.createElement('script')
  script.defer = true
  script.src = SCRIPT_SRC
  script.dataset.websiteId = WEBSITE_ID
  document.head.appendChild(script)
}

export const initAnalytics = () => {
  if (getConsent() === 'all') load()
  window.addEventListener('consentchange', (e) => {
    if (e.detail === 'all') load()
    else if (loaded) window.location.reload() // withdrawn: reload so the tracker is gone
  })
}

// Custom event, e.g. track('Join form sent'). Clicks can also use data-umami-event="…" on the element.
export const track = (name, data) => window.umami?.track(name, data)
