import type { Metadata } from 'next'
import Link from 'next/link'
import { CookieSettingsButton } from '../components/CookieConsent'
import PlayStoreLink from '../components/PlayStoreLink'

export const metadata: Metadata = {
  title: 'Private Period Tracker That Works Offline | Marea',
  description: 'Marea keeps your period data only on your phone. No account, no cloud, and no internet permission, which you can check yourself on Google Play.',
  alternates: { canonical: '/private-period-tracker/' },
  openGraph: {
    title: 'A period tracker that keeps your data on your phone',
    description: 'No account, no cloud, and no internet permission. Check it yourself on Google Play.',
    type: 'website',
    url: '/private-period-tracker/',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Marea: Know your cycle. Know yourself.' }],
  },
}

export default function PrivatePeriodTrackerPage() {
  return (
    <>
      <nav className="article-page-nav">
        <Link href="/" className="nav-logo">
          <svg height="22" viewBox="175 428 705 157" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 'auto', display: 'block' }}>
            <g transform="translate(109.5, 397.0) scale(1.15)">
              <path d="M 70,150 C 110,150 135,100 165,100 S 210,150 235,150 C 280,150 315,70 358,70 S 405,150 430,150 C 475,150 535,102 590,70 C 610,60 625,54 630,52" fill="none" stroke="#7A4545" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="650" cy="46" r="13" fill="#7A4545" />
            </g>
          </svg>
          <span className="nav-wordmark">Marea</span>
        </Link>
        <Link href="/" className="article-back-link">← Home</Link>
      </nav>

      <main className="page-wrap">
        <h1 className="page-title">A period tracker that keeps your data on your phone</h1>
        <p className="page-meta">Last updated: 26 December 2026</p>

        <section className="policy-section">
          <p>
            Marea is a free period tracker for Android that works without the internet. You don&apos;t create an account, and your
            cycle data is stored only on your phone. The app does not ask Android for network access, so it has no connection to
            send your data over.
          </p>
          <p><PlayStoreLink source="private_tracker_page">Get Marea on Google Play</PlayStoreLink></p>
        </section>

        <section className="policy-section">
          <h2>Check it yourself</h2>
          <p>You don&apos;t have to take our word for it. Google Play lists what every app can access.</p>
          <ol>
            <li>Open <PlayStoreLink source="private_tracker_check">Marea on Google Play</PlayStoreLink></li>
            <li>Tap <strong>About this app</strong></li>
            <li>Scroll to <strong>Permissions</strong> and open the details</li>
          </ol>
          <p>
            An app that can go online shows &ldquo;have full network access&rdquo; there. When we checked on 25 December 2026, Marea
            showed only three items: run at startup and control vibration, which reminders use, and the Google Play license check.
          </p>
          <p>You can do the same check on any period tracker you are thinking of using.</p>
        </section>

        <section className="policy-section">
          <h2>What stays on your phone</h2>
          <ul>
            <li>Your period dates and cycle length</li>
            <li>Your daily check-ins, such as sleep, mood, stress, movement and hydration</li>
            <li>Your predictions and insights, which are worked out on the phone</li>
            <li>Your reminders and settings</li>
          </ul>
          <p>
            We have no servers holding your data, so we can&apos;t read it, sell it or hand it over. You can also turn on App Lock,
            which asks for your fingerprint, face or phone passcode each time you open Marea.
          </p>
        </section>

        <section className="policy-section">
          <h2>What to know before you choose it</h2>
          <ul>
            <li><strong>There is no backup.</strong> If you lose your phone or uninstall Marea, your history is gone and we can&apos;t restore it.</li>
            <li><strong>It doesn&apos;t sync</strong> between phones or share with a partner.</li>
            <li><strong>It is on Android today.</strong> The iPhone app is coming soon.</li>
            <li><strong>Someone who can unlock your phone</strong> may be able to open the app. App Lock helps with this.</li>
          </ul>
          <p>
            If you need sync or a backup, another tracker will suit you better. We compare
            {' '}<Link href="/private-period-tracker-comparison">eight period trackers</Link>, including where others beat Marea.
            Coming from Flo? <Link href="/switch-from-flo">Copy your data before you delete anything</Link>.
          </p>
        </section>

        <section className="policy-section">
          <h2>Common questions</h2>
          <h3>Can I use Marea without an account?</h3>
          <p>Yes. Marea never asks for your name, email or phone number.</p>
          <h3>Does Marea work without internet?</h3>
          <p>Yes. After you install it, tracking, predictions, insights and reminders all work offline.</p>
          <h3>How do I delete my data?</h3>
          <p>Uninstall the app, or clear its storage in your phone&apos;s settings. The <Link href="/data-deletion">data deletion page</Link> has the steps.</p>
          <h3>Does this website track me?</h3>
          <p>
            The website is separate from the app and uses analytics to count visits. It can&apos;t see anything you enter in the app.
            The <Link href="/privacy-policy">privacy policy</Link> lists what it uses.
          </p>
        </section>
      </main>

      <footer>
        <Link href="/" className="ft-logo"><span className="ft-wm">Marea</span></Link>
        <div className="ft-links">
          <Link href="/articles">Articles</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/data-deletion">Data Deletion</Link>
          <CookieSettingsButton />
        </div>
        <div>© 2026 Marea · Not a medical device · Not medical advice</div>
      </footer>
    </>
  )
}
