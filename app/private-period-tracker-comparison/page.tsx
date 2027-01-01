import type { Metadata } from 'next'
import Link from 'next/link'
import { CookieSettingsButton } from '../components/CookieConsent'
import PlayStoreLink from '../components/PlayStoreLink'

export const metadata: Metadata = {
  title: 'Best Private Period Trackers: 8 Apps Compared | Marea',
  description: 'Eight period trackers compared on where your data is kept, internet access, backup, languages and price. Written by the makers of one of them.',
  alternates: { canonical: '/private-period-tracker-comparison/' },
  openGraph: {
    title: 'Private period trackers: eight apps compared',
    description: 'Where each app keeps your data, whether it can go online or back up, and who it suits. Written by the makers of one of them.',
    type: 'website',
    url: '/private-period-tracker-comparison/',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Marea: Know your cycle. Know yourself.' }],
  },
}

const CHECKED = '26 December 2026'

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`

// Alphabetical, with our own app last and marked as ours. Recheck every row at its source before changing CHECKED.
const apps = [
  {
    name: 'Apple Health',
    account: 'Built into iPhone',
    online: 'Yes, for iCloud',
    data: 'Your phone, and iCloud if you use it',
    backup: 'Yes, iCloud or export',
    languages: 'Your iPhone’s',
    phones: 'iPhone',
    cost: 'Comes with iPhone',
  },
  {
    name: 'Clue',
    account: 'Needed',
    online: 'Yes',
    data: 'Clue’s servers in Ireland and Germany',
    backup: 'Kept with your account',
    languages: '27',
    phones: 'iPhone, Android',
    cost: 'Free, paid extras',
  },
  {
    name: 'Cykel',
    account: 'None',
    online: 'Yes, for crash reports',
    data: 'Your phone',
    backup: 'Yes, a file you save yourself',
    languages: '8',
    phones: 'Android',
    cost: 'Free to install, no ads',
  },
  {
    name: 'drip',
    account: 'None',
    online: 'No',
    data: 'Your phone',
    backup: 'Yes, export and import',
    languages: 'English',
    phones: 'iPhone, Android',
    cost: 'Free, no ads',
  },
  {
    name: 'Euki',
    account: 'None',
    online: 'Yes',
    data: 'Your phone',
    backup: 'None found by Mozilla',
    languages: 'English, Spanish',
    phones: 'iPhone, Android',
    cost: 'Free, no ads',
  },
  {
    name: 'Flo',
    account: 'Named or anonymous',
    online: 'Yes',
    data: 'Flo’s servers',
    backup: 'Kept with your account',
    languages: '21',
    phones: 'iPhone, Android',
    cost: 'Free, paid extras',
  },
  {
    name: 'Maya',
    account: 'Needed when tested in 2025',
    online: 'Yes',
    data: 'Maya’s servers, when tested in 2025',
    backup: 'Not checked',
    languages: '14',
    phones: 'iPhone, Android',
    cost: 'Free with ads, paid extras',
  },
  {
    name: 'Marea',
    ours: true,
    account: 'None',
    online: 'No',
    data: 'Your phone',
    backup: 'None',
    languages: 'English',
    phones: 'Android, iPhone coming soon',
    cost: 'Free, no ads',
  },
]

export default function PrivatePeriodTrackerComparisonPage() {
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
        <Link href="/private-period-tracker" className="article-back-link">← How Marea stays private</Link>
      </nav>

      <main className="page-wrap">
        <h1 className="page-title">Private period trackers: eight apps compared</h1>
        <p className="page-meta">Last updated: {CHECKED}</p>

        <section className="policy-section">
          <p>
            <strong>We make Marea, one of the apps on this page.</strong> So we put our own app last, say where the
            others are better, and link to the source of each claim so you can check us.
          </p>
          <h2>The short answer</h2>
          <ul>
            <li><strong>You have an iPhone and don&apos;t want to install anything:</strong> Apple Health.</li>
            <li><strong>You have Android and want a backup you control:</strong> Cykel.</li>
            <li><strong>You want open code and your own copy of your data:</strong> drip.</li>
            <li><strong>You want a small app that outside experts have tested:</strong> Euki.</li>
            <li><strong>You want your history on any phone, and accept that a company holds it:</strong> Clue or Flo.</li>
            <li><strong>You want Hindi, Tamil or another of its 14 languages, and accept an online app:</strong> Maya.</li>
            <li><strong>You have Android, want no internet permission, and can live without a backup:</strong> Marea.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>The eight apps side by side</h2>
          <div className="compare-scroll" role="region" aria-label="Comparison of eight period trackers" tabIndex={0}>
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">App</th>
                  <th scope="col">Account</th>
                  <th scope="col">Can go online</th>
                  <th scope="col">Where your data is kept</th>
                  <th scope="col">Backup</th>
                  <th scope="col">Languages</th>
                  <th scope="col">Phones</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                {apps.map(app => (
                  <tr key={app.name} className={app.ours ? 'compare-ours' : undefined}>
                    <th scope="row">
                      {app.name}
                      {app.ours && <span className="compare-badge">Our app</span>}
                    </th>
                    <td>{app.account}</td>
                    <td>{app.online}</td>
                    <td>{app.data}</td>
                    <td>{app.backup}</td>
                    <td>{app.languages}</td>
                    <td>{app.phones}</td>
                    <td>{app.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            On a phone, swipe the table sideways to see all of it. Checked on {CHECKED}. Languages are the number on each app&apos;s
            store page, or their names when there are only one or two.
          </p>
        </section>

        <section className="policy-section">
          <h2>How we compared them</h2>
          <p>
            We read each app&apos;s store page and its privacy or help pages, plus published tests by Mozilla, Privacy International
            and SFLC.in, a digital rights group. We did not run our own tests on the other apps. We chose three widely installed apps,
            the tracker built into every iPhone, and four small apps that say they keep your data on your phone. There are many more
            period trackers than these eight, and <Link href="/period-app-privacy-study">we list what 48 of them say about your data</Link>.
          </p>
        </section>

        <section className="policy-section">
          <h2>Apple Health</h2>
          <p>
            Every iPhone can track periods in its own Health app, and <a href="https://support.apple.com/en-us/HT210407">you don&apos;t need
            an Apple Watch</a>. Apple says your health data is <a href="https://www.apple.com/legal/privacy/data/en/health-app/">encrypted when
            your phone is locked</a>. With iCloud on, it is backed up by default, and Apple says it can&apos;t read it if your account uses
            two-factor authentication. You can turn the iCloud copy off, and you can export your data.
          </p>
          <p><strong>Suits you if</strong> you use an iPhone and expect to stay with one. Marea for iPhone is coming soon.</p>

          <h2>Clue</h2>
          <p>
            Clue comes from a company in Berlin. You <a href="https://support.helloclue.com/hc/en-us/articles/360036966192-Why-can-t-I-use-Clue-without-an-account-">need
            a free account</a>, and your data is stored on <a href="https://support.helloclue.com/hc/en-us/articles/360000757886-Where-is-my-data-stored">its
            servers in Ireland and Germany</a>. Its <a href="https://apps.apple.com/ng/app/clue-period-tracker-calendar/id657189652">App Store page</a> lists
            27 languages. It says the app uses identifiers to track you across other companies&apos; apps and websites. You can{' '}
            <a href="https://support.helloclue.com/hc/en-us/articles/17320910724125-How-do-I-get-a-copy-of-my-Clue-data">ask for a copy of your data</a>.
          </p>
          <p><strong>Suits you if</strong> you want an established app in your language and are comfortable with an account.</p>

          <h2>Cykel</h2>
          <p>
            Cykel is a small, new app, released on Google Play in June 2026. <a href={play('com.cykel.tracker')}>Its page</a> says
            your data stays in an encrypted database on your phone, with no account and no ads. You can save an encrypted backup with
            your own passphrase, which Marea can&apos;t do. It has eight languages, including Spanish, French and Hindi, and a mode for PCOS.
          </p>
          <p>
            It does ask for internet access. Its <a href="https://www.cykel.in/privacy">privacy policy</a> says this is only for crash
            reports, which go to a Google service and contain no health data.
          </p>
          <p><strong>Suits you if</strong> you want a backup or one of its languages, and crash reports don&apos;t bother you.</p>

          <h2>drip</h2>
          <p>
            drip is made by a volunteer team and its code is open for anyone to read. <a href={play('com.drip')}>Its page</a> says
            everything stays on your phone, with no account and no ads, and you can import, export and password-protect your data. Like
            Marea, it does not list full network access among its permissions.
          </p>
          <p><strong>Suits you if</strong> you want open code, detailed charts and your own copy of your data. It is <a href="https://dripapp.org/faq.html">in English only</a> for now.</p>

          <h2>Euki</h2>
          <p>
            Euki is a free, open source app from a non-profit in the United States. Of the apps here that keep your data
            on your phone, it is the one we found the most outside testing for. <a href="https://www.mozillafoundation.org/privacynotincluded/euki/">Mozilla gave it 10 out
            of 10</a> in July 2026, and <a href="https://privacyinternational.org/long-read/5563/euki-research-findings">Privacy International</a> saw
            no user data being sent when it tested the app in 2025.
          </p>
          <p>
            Mozilla also noted two limits. If you lose your phone or your PIN, your data can&apos;t be recovered. And some information
            pages opened inside the app load trackers from Google, Meta and Microsoft. Its App Store page lists English and Spanish.
          </p>
          <p><strong>Suits you if</strong> independent testing matters most to you and English works for you.</p>

          <h2>Flo</h2>
          <p>
            Flo is the most installed app here, with more than 100 million downloads on <a href={play('org.iggymedia.periodtracker')}>Google Play</a>.
            Your data is kept on its servers. Its <a href="https://flo.health/product-tour/anonymous-mode">Anonymous Mode</a> lets you use
            it without giving your name or email, but the data still goes to Flo, and losing your phone means losing that history.
          </p>
          <p>
            In 2021 Flo settled with the US Federal Trade Commission, which <a href="https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google">alleged
            that it had shared users&apos; health data</a> with firms including Facebook and Google after promising to keep it private.
            The order requires Flo to get users&apos; consent before sharing their health information.
          </p>
          <p><strong>Suits you if</strong> you want a very widely used app and accept that your data is held online. Its App Store page lists 21 languages.</p>
          <p>Already on Flo and want to move? <Link href="/switch-from-flo">How to leave Flo and take your data with you</Link>.</p>

          <h2>Maya</h2>
          <p>
            Maya is made by Plackal Tech, an Indian company, and has more than 10 million downloads. Its <a href="https://apps.apple.com/app/id492534636">App
            Store page</a> lists 14 languages, including Hindi and Tamil. It shows ads and sells extras.
          </p>
          <p>
            When <a href="https://privacyinternational.org/long-read/5564/maya-research-findings">Privacy International tested it in
            2025</a>, it needed an account with an email address, and cycle details and notes were sent to its servers. Its <a href="https://play.google.com/store/apps/datasafety?id=in.plackal.lovecyclesfree">data
            safety page</a> says it may collect health information and location, and may share device IDs and app activity with other companies.
          </p>
          <p><strong>Suits you if</strong> you want one of its languages and that matters more to you than keeping your data off the internet.</p>

          <h2>Marea</h2>
          <p>
            Marea is ours. It has no account and no ads, and it keeps your data on your phone. It does not ask Android for internet
            access. <Link href="/private-period-tracker">This page shows how to check that</Link>.
          </p>
          <p>These are its weak points today:</p>
          <ul>
            <li><strong>No backup or export.</strong> If you lose your phone, your history is gone.</li>
            <li><strong>English only</strong> for now.</li>
            <li><strong>Android only today.</strong> The iPhone app is coming soon.</li>
            <li><strong>New and small.</strong> It has more than 100 installs and no public rating, and we know of no outside test of its privacy.</li>
          </ul>
          <p><strong>Suits you if</strong> you want a simple tracker that has no way to go online, and losing your history with your phone is acceptable.</p>
        </section>

        <section className="policy-section">
          <h2>What one study of five apps found</h2>
          <p>
            In March 2025 <a href="https://sflc.in/menstruapps-tracking-your-cycle-or-tracking-you/">SFLC.in compared five period apps</a> against
            seven data protection principles. Flo, Clue and Maya were among them, and each met two of the seven.
          </p>
        </section>

        <section className="policy-section">
          <h2>How to check any period tracker</h2>
          <ol>
            <li><span>Open the app&apos;s page on Google Play and read <strong>Data safety</strong>. The developer fills this in, so treat it as their word.</span></li>
            <li><span>Tap <strong>About this app</strong>, then open the details under <strong>Permissions</strong>. &ldquo;Full network access&rdquo; means the app can go online.</span></li>
            <li><span>Install it and see if it lets you start without an email address or phone number.</span></li>
            <li><span>Look for a way to export your data, and one to delete it, before you add months of history.</span></li>
          </ol>
          <p>
            An app that can go online is not always sending your data. Cykel and Euki can both go online and say your data stays on
            your phone. The permission only tells you what is possible.
          </p>
        </section>

        <section className="policy-section">
          <h2>If Marea fits</h2>
          <p>It is free on Android, and you can start without signing up. The iPhone app is coming soon.</p>
          <p><PlayStoreLink source="comparison_page">Get Marea on Google Play</PlayStoreLink></p>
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
