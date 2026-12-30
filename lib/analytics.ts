// The Tag Manager container sends visits to Marea's Google Analytics property (GA_ID).
// GA_ID is only used here to switch tracking off again when a visitor changes their mind.
const GTM_ID = 'GTM-TF7T9Q9H'
const GA_ID = 'G-51VWXF0KDJ'

// Google Analytics and Mixpanel only load after a visitor accepts. The choice is kept in this browser for
// 6 months, then we ask again. Visitors can change it from "Cookie settings" in the footer.
export type Consent = 'granted' | 'denied'

const KEY = 'marea_cookie_consent'
// Until version 2 the banner asked about Google Analytics only, so an older "yes" is asked again.
const VERSION = 2
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000
export const OPEN_CONSENT_EVENT = 'marea:cookie-settings'

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>

export function readConsent(): Consent | null {
  try {
    const { choice, at, v } = JSON.parse(localStorage.getItem(KEY) || '{}')
    if ((choice !== 'granted' && choice !== 'denied') || !(Date.now() - at < MAX_AGE_MS)) return null
    if (choice === 'granted' && v !== VERSION) return null
    return choice
  } catch {
    return null
  }
}

export function saveConsent(choice: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now(), v: VERSION }))
  } catch {
    // Storage can be blocked. The choice then only applies to this page.
  }
}

export function startAnalytics() {
  const w = window as unknown as GtagWindow
  w[`ga-disable-${GA_ID}`] = false
  if (w.gtag) return
  w.dataLayer = w.dataLayer || []
  // Google's script needs the real arguments object here, not an array.
  w.gtag = function gtag() {
    w.dataLayer!.push(arguments)
  }
  // Visitors agree to visit statistics only, so everything to do with ads stays off.
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  w.gtag('js', new Date())
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(s)
}

// Stops Google Analytics on this page and removes its cookies.
export function stopAnalytics() {
  ;(window as unknown as GtagWindow)[`ga-disable-${GA_ID}`] = true
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0]
    if (!/^_ga(_|$)/.test(name)) continue
    for (const domain of ['', `; domain=${location.hostname}`, '; domain=.trackwithmarea.com']) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`
    }
  }
}

// Sends a click or form event to Google Analytics. Does nothing unless the visitor accepted.
export function sendEvent(name: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as GtagWindow
  if (!w.gtag || w[`ga-disable-${GA_ID}`]) return
  // Google Analytics reads "source" as the traffic source, so the button's position is sent as "placement".
  const { source, ...rest } = params
  w.gtag('event', name, { ...rest, ...(source !== undefined && { placement: source }), send_to: GA_ID })
}
