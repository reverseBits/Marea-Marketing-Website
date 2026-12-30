'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  OPEN_CONSENT_EVENT, readConsent, saveConsent, startAnalytics, stopAnalytics, type Consent,
} from '@/lib/analytics'
import { stopMixpanel, track } from '@/lib/mixpanel'

function apply(choice: Consent | null) {
  if (choice === 'granted') startAnalytics()
  else {
    stopAnalytics()
    stopMixpanel()
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const choice = readConsent()
    apply(choice)
    setOpen(choice === null)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  if (!open) return null

  const choose = (choice: Consent) => {
    saveConsent(choice)
    apply(choice)
    // This page was opened before the visitor accepted, so it is counted now.
    if (choice === 'granted') track('page_viewed', { path: window.location.pathname })
    setOpen(false)
  }

  return (
    <section className="cookie-banner" aria-label="Cookie consent">
      <p>
        Can we use Google Analytics and Mixpanel to see how people use this website? They stay off unless you accept.
        This never includes anything you enter in the Marea app. <Link href="/privacy-policy#website">Privacy Policy</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose('denied')}>Decline</button>
        <button type="button" onClick={() => choose('granted')}>Accept</button>
      </div>
    </section>
  )
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="cookie-settings" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Cookie settings
    </button>
  )
}
