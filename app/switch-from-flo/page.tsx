import type { Metadata } from 'next'
import Link from 'next/link'
import { CookieSettingsButton } from '../components/CookieConsent'
import PlayStoreLink from '../components/PlayStoreLink'

export const metadata: Metadata = {
  title: 'How to Leave Flo and Take Your Data With You | Marea',
  description: 'Get a copy of your Flo data, cancel Premium and delete your account, in the right order. Plus what each new period tracker can and can’t bring over.',
  alternates: { canonical: '/switch-from-flo/' },
  openGraph: {
    title: 'How to leave Flo and take your data with you',
    description: 'Copy your data, cancel Premium, then delete the account. Written by the makers of another period tracker.',
    type: 'website',
    url: '/switch-from-flo/',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Marea: Know your cycle. Know yourself.' }],
  },
}

// Recheck every Flo step at the linked Flo page, and the court section, before changing CHECKED.
const CHECKED = '28 December 2026'

export default function SwitchFromFloPage() {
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
        <Link href="/private-period-tracker-comparison" className="article-back-link">← Compare trackers</Link>
      </nav>

      <main className="page-wrap">
        <h1 className="page-title">How to leave Flo and take your data with you</h1>
        <p className="page-meta">Last updated: {CHECKED}</p>

        <section className="policy-section">
          <p>
            <strong>Don&apos;t start by deleting the app.</strong> Flo&apos;s <a href="https://flo.health/privacy-policy">privacy policy</a> says
            that if you only remove the app, it keeps your data for three years in case you come back. To have it erased sooner, you
            need to delete your account.
          </p>
          <p>Do it in this order:</p>
          <ol>
            <li><span>Ask Flo for a copy of your data, and wait until you have it.</span></li>
            <li><span>Write down your recent period dates.</span></li>
            <li><span>Cancel Flo Premium, if you pay for it.</span></li>
            <li><span>Set up your new tracker.</span></li>
            <li><span>Delete your Flo account, then the app.</span></li>
          </ol>
          <p>
            We make Marea, another period tracker, so we have an interest in this. We are not connected to Flo. The steps come from
            Flo&apos;s own help pages, checked on {CHECKED}. We have not run them on a Flo account ourselves.
          </p>
        </section>

        <section className="policy-section">
          <h2>1. Get a copy of your data</h2>
          <p>iPhone users with Premium can download a report with some of their data in the app. For the full copy, <a href="https://help.flo.health/hc/en-us/articles/360054973811-How-do-I-export-my-data">Flo asks you to message its support team</a>:</p>
          <ol>
            <li><span>Open Flo and tap your picture to open the menu.</span></li>
            <li><span>Tap <strong>Help</strong>, scroll down and tap <strong>Contact us</strong>.</span></li>
            <li><span>Ask for an export of your data.</span></li>
          </ol>
          <p>
            Flo sends a text file you can read and a JSON file made for other software. Its help page gives no waiting time. Its privacy policy
            says requests are handled within one month, so ask before you do anything else.
          </p>
          <p>
            <strong>If you use Anonymous Mode,</strong> Flo says you have to register your account before you can export.
          </p>
        </section>

        <section className="policy-section">
          <h2>2. Write down your recent dates</h2>
          <p>
            Most trackers can&apos;t read Flo&apos;s file, so plan to type some dates in by hand. While you still have Flo open, note the first
            and last day of your last few periods. Clue asks for three. More gives you a fuller record.
          </p>
        </section>

        <section className="policy-section">
          <h2>3. Cancel Flo Premium</h2>
          <p>
            Flo&apos;s pages on cancelling don&apos;t say that deleting your account stops the payments, so cancel first. Flo advises doing it at
            least 24 hours before the next payment.
          </p>
          <ul>
            <li><strong>Paid through Google Play:</strong> open the Play Store, tap your picture, then <strong>Payments &amp; subscriptions</strong>, <strong>Subscriptions</strong>, Flo, <strong>Cancel subscription</strong>. <a href="https://help.flo.health/hc/en-us/articles/360042141652-How-can-I-cancel-my-subscription-Android">Flo&apos;s Android steps</a></li>
            <li><strong>Paid through Apple:</strong> open Settings, tap your name, then <strong>Subscriptions</strong>, Flo, <strong>Cancel Subscription</strong>. <a href="https://help.flo.health/hc/en-us/articles/360042141452-How-can-I-cancel-my-subscription-iOS">Flo&apos;s iPhone steps</a></li>
            <li><strong>Paid on Flo&apos;s website:</strong> sign in at app.flo.health, open your profile, then <strong>Subscriptions</strong>.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>4. Set up your new tracker</h2>
          <p>What happens to your history depends on where you go.</p>
          <h3>drip</h3>
          <p>
            The best choice if keeping years of history matters most. drip can import a file, and <a href="https://dripapp.org/faq.html">its help
            page</a> links to a converter for Flo data. Someone outside the drip team made the converter, and drip can&apos;t guarantee the result,
            so check a few dates afterwards. We haven&apos;t tested it or looked at what it does with your file.
          </p>
          <h3>Clue</h3>
          <p>
            Clue <a href="https://support.helloclue.com/hc/en-us/articles/29049267111069-What-about-the-data-on-my-current-tracker">can&apos;t import files
            from other trackers</a> today. It asks you to enter your last three periods, and you can add older ones by hand. You need an
            account, and your data is kept on Clue&apos;s servers.
          </p>
          <h3>Marea, our app</h3>
          <p>
            Marea can&apos;t import your Flo file either, so you start again and enter your dates by hand. It has no account, and it does not
            ask Android for internet access, so your data stays on your phone. <Link href="/private-period-tracker">Here is how to check that yourself</Link>.
          </p>
          <p>
            It also has no backup: lose your phone and the history is gone. It is in English, on Android only for now, and the iPhone app
            is coming soon. If any of that rules it out, we compare <Link href="/private-period-tracker-comparison">eight trackers</Link>, including Apple Health on iPhone.
          </p>
          <p><PlayStoreLink source="switch_from_flo">Get Marea on Google Play</PlayStoreLink></p>
        </section>

        <section className="policy-section">
          <h2>5. Delete your Flo account</h2>
          <p>Check that you can open the files Flo sent you. Deleting can&apos;t be undone. Then follow <a href="https://help.flo.health/hc/en-us/articles/360042567131-How-can-I-delete-my-account">Flo&apos;s steps</a>:</p>
          <ol>
            <li><span>Open Flo and tap your picture to open the menu.</span></li>
            <li><span>Tap <strong>Privacy settings</strong>.</span></li>
            <li><span>Tap <strong>Delete account</strong> and follow the instructions.</span></li>
            <li><span>Remove the app from your phone.</span></li>
          </ol>
          <p>
            If that doesn&apos;t work, email <a href="mailto:support@flo.health">support@flo.health</a>. Flo&apos;s privacy policy says it handles
            requests within one month, and that clearing its backup copies can take up to 90 days. It may keep some data where the law requires it.
          </p>
        </section>

        <section className="policy-section">
          <h2>You may not need to leave</h2>
          <p>
            If you like Flo and mainly want your name off your data, look at its <a href="https://flo.health/product-tour/anonymous-mode">Anonymous
            Mode</a> first. It moves your cycle history to a new account without your name or email. Your data is still kept
            by Flo, and if you lose your phone you can&apos;t get it back. You also can&apos;t return to your old account.
          </p>
        </section>

        <section className="policy-section">
          <h2>What happened with Flo and user data</h2>
          <p>
            <strong>2021.</strong> The US Federal Trade Commission <a href="https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google">finalised
            an order against Flo</a>. It had alleged that Flo shared users&apos; health data with firms including Facebook and Google after promising to
            keep it private. The order requires Flo to get consent before sharing health information, and to have its privacy practices independently reviewed.
          </p>
          <p>
            <strong>2025.</strong> Flo settled a US class action during the trial. The jury then <a href="https://www.labaton.com/cases/frasco-v-flo-health-inc">found
            Meta liable</a>, and that verdict was against Meta only. The case covers people in the US who entered period or pregnancy
            details in Flo between November 2016 and February 2019.
          </p>
          <p>
            <strong>2026.</strong> Claims for the $59.5 million settlements with Flo, Google and Flurry closed on 15 October. The page linked above is
            from the lawyers who brought the case, and is the place to check for news.
          </p>
          <p>This is our own reading of those pages and not legal advice. It describes the past, so read Flo&apos;s current privacy policy to see what it does today.</p>
        </section>

        <section className="policy-section">
          <h2>Common questions</h2>
          <h3>Does deleting the Flo app delete my data?</h3>
          <p>No. Flo&apos;s privacy policy says it keeps the data for three years after you delete the app, unless you ask for it to be erased sooner.</p>
          <h3>Can I move my Flo history to another app?</h3>
          <p>To drip, with a converter made by someone else. Clue and Marea need you to enter dates by hand.</p>
          <h3>Can I get my data after I delete my account?</h3>
          <p>No. Flo says deletion is permanent, so ask for your copy first.</p>
          <p>Seen something here that is wrong or out of date? Write to <a href="mailto:hello@trackwithmarea.com">hello@trackwithmarea.com</a> and we will check it and correct it.</p>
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
