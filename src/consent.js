import { useEffect, useState } from 'react'

// The visitor's privacy choice: 'all' (analytics + external map) or 'essential'.
// Storing the choice itself is strictly necessary, so it needs no consent (§ 25 Abs. 2 TDDDG).
const KEY = 'tus-consent'

export const getConsent = () => {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export const setConsent = (value) => {
  try { localStorage.setItem(KEY, value) } catch { /* private mode: ask again next visit */ }
  window.dispatchEvent(new CustomEvent('consentchange', { detail: value }))
}

// Reopens the banner, e.g. from the footer's "Privacy settings" link.
export const openConsentSettings = () => window.dispatchEvent(new Event('consentopen'))

export const useConsent = () => {
  const [consent, setState] = useState(getConsent)
  useEffect(() => {
    const onChange = (e) => setState(e.detail)
    window.addEventListener('consentchange', onChange)
    return () => window.removeEventListener('consentchange', onChange)
  }, [])
  return consent
}
