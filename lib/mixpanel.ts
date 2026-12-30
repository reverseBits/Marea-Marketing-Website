import mixpanel from 'mixpanel-browser'
import { readConsent, sendEvent } from '@/lib/analytics'

// Google Analytics already counts page views by itself.
const PAGE_VIEW_EVENTS = ['page_viewed', 'article_viewed']

const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN

let initialized = false

// Mixpanel only starts after a visitor accepts in the cookie banner.
function ready() {
  if (!TOKEN || typeof window === 'undefined' || readConsent() !== 'granted') return false
  if (!initialized) {
    mixpanel.init(TOKEN, {
      track_pageview: false,
      persistence: 'localStorage',
      ignore_dnt: true,
      debug: process.env.NODE_ENV === 'development',
      api_host: 'https://api-eu.mixpanel.com',
    })
    initialized = true
  }
  if (mixpanel.has_opted_out_tracking()) mixpanel.opt_in_tracking({ track: () => {} })
  return true
}

export function track(event: string, props?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  if (!PAGE_VIEW_EVENTS.includes(event)) sendEvent(event, props)
  if (ready()) mixpanel.track(event, props)
}

// Stops Mixpanel on this page and removes what it kept in this browser, also from earlier visits.
export function stopMixpanel() {
  if (!TOKEN) return
  if (initialized) mixpanel.opt_out_tracking({ delete_user: false })
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.includes(TOKEN)) localStorage.removeItem(key)
    }
  } catch {
    // Storage can be blocked. Then there is nothing to remove.
  }
}
