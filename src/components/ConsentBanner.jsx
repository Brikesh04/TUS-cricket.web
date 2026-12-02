import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, setConsent } from '../consent'

// Asks once, on the first visit. Both choices look the same, so neither is pushed.
export const ConsentBanner = () => {
  const [open, setOpen] = useState(() => getConsent() === null)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener('consentopen', reopen)
    return () => window.removeEventListener('consentopen', reopen)
  }, [])

  if (!open) return null

  const choose = (value) => {
    setConsent(value)
    setOpen(false)
  }

  return (
    <div className="consent" role="dialog" aria-labelledby="consent-title" aria-live="polite">
      <strong id="consent-title">Your privacy</strong>
      <p>
        No tracking cookies here. May we count visits anonymously and show maps from OpenStreetMap?
        Change it any time in the footer. <Link to="/privacy">Details</Link>
      </p>
      <div className="consent__actions">
        <button type="button" className="hm-btn hm-btn--dark" onClick={() => choose('essential')}>Essential only</button>
        <button type="button" className="hm-btn hm-btn--dark" onClick={() => choose('all')}>Accept</button>
      </div>
    </div>
  )
}

export default ConsentBanner
