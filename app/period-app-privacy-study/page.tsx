import type { Metadata } from 'next'
import Link from 'next/link'
import { CookieSettingsButton } from '../components/CookieConsent'
import PlayStoreLink from '../components/PlayStoreLink'
import { apps, CHECKED, type AppPrivacy } from '@/lib/period-app-privacy'
import { differences } from '@/lib/period-app-policy-differences'

const ours = apps.find(a => a.name === 'Marea')!
const others = apps.filter(a => a !== ours)
const count = (test: (a: AppPrivacy) => boolean) => others.filter(test).length

const TOTAL = others.length
const sharing = count(a => a.shares > 0)
const neither = others.filter(a => a.shares === 0 && a.collects === 0)
const withAds = count(a => a.ads)
const location = count(a => a.collectsFirst.includes('Location'))
const healthShared = others.filter(a => a.sharesFirst.includes('Health'))
const notEncrypted = others.filter(a => a.encrypted === 'no')
const noDeletion = others.filter(a => a.deletion === 'no')

export const metadata: Metadata = {
  title: `Period Tracker Privacy: What ${TOTAL} Apps Say They Share | Marea`,
  description: `We read the Google Play data safety summary of ${TOTAL} period apps. ${sharing} say they may share data with other companies. See every app in one table.`,
  alternates: { canonical: '/period-app-privacy-study/' },
  openGraph: {
    title: `What ${TOTAL} period apps say they do with your data`,
    description: `${sharing} of ${TOTAL} say they may share data with other companies. Every app in one table, with the source. Written by the makers of another period app.`,
    type: 'website',
    url: '/period-app-privacy-study/',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Marea: Know your cycle. Know yourself.' }],
  },
}

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`
const names = (list: AppPrivacy[]) => new Intl.ListFormat('en', { type: 'conjunction' }).format(list.map(a => a.name))

const downloads = (n: number) => (n >= 1e6 ? `${n / 1e6}M+` : n >= 1e3 ? `${n / 1e3}K+` : `${n}+`)

// Google's summary names only the first types when there are four or more.
function types(n: number, first: string) {
  if (n === 0) return 'Nothing'
  const shown = first.split(', ').length
  const list = first.toLowerCase().replace('ids', 'IDs')
  return n > shown ? `${n} types, first: ${list}` : `${n} ${n === 1 ? 'type' : 'types'}: ${list}`
}

const word = { yes: 'Yes', no: 'No', 'not stated': 'Not stated' }

export default function PeriodAppPrivacyStudyPage() {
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
        <h1 className="page-title">What {TOTAL} period apps say they do with your data</h1>
        <p className="page-meta">Checked on Google Play: {CHECKED}</p>

        <section className="policy-section">
          <p>
            <strong>{sharing} of {TOTAL} period apps say on Google Play that they may share data with other companies.</strong> Only{' '}
            {neither.length} say they share nothing and collect nothing. For <strong>{differences.length} of {TOTAL}</strong>, the app&apos;s own privacy policy
            says something different.
          </p>
          <p>
            We make Marea, another period app, so we have an interest in this. Marea is not in any of the numbers. It has its own row at the
            end of the table, and every app name links to its Google Play page so you can check us.
          </p>
          <h2>What we found</h2>
          <ul>
            <li><strong>{sharing} of {TOTAL}</strong> say they may share at least one type of data with third parties.</li>
            <li><strong>{healthShared.length} name health and fitness</strong> among the data they may share: {names(healthShared)}. There may be more, because Google&apos;s summary doesn&apos;t name every type.</li>
            <li><strong>At least {location}</strong> say they may collect your location.</li>
            <li><strong>{withAds}</strong> show ads.</li>
            <li><strong>{notEncrypted.length}</strong> say data isn&apos;t encrypted: {names(notEncrypted)}.</li>
            <li><strong>{noDeletion.length}</strong> say data can&apos;t be deleted: {names(noDeletion)}.</li>
            <li><strong>{neither.length}</strong> say they share nothing and collect nothing: {names(neither)}. WomanLog&apos;s privacy policy says it does collect data if you make an account.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>Where the label and the privacy policy differ</h2>
          <p>
            We also opened the privacy policy of every app on {CHECKED}. For {differences.length} of {TOTAL}, it doesn&apos;t match the Google Play label. We
            can&apos;t tell which of the two is right, or why they differ. One may be out of date, and some policies cover several apps or a website too.
          </p>
          <div className="compare-scroll" role="region" aria-label="Apps whose label and privacy policy differ" tabIndex={0}>
            <table className="compare-table">
              <thead>
                <tr><th scope="col">App and maker</th><th scope="col">Google Play label</th><th scope="col">Privacy policy</th></tr>
              </thead>
              <tbody>
                {differences.map(d => {
                  const app = apps.find(a => a.id === d.id)!
                  return (
                    <tr key={d.id}>
                      <th scope="row">
                        <a href={play(d.id)} style={{ color: 'inherit' }}>{app.name}</a>
                        {app.maker !== app.name && <span style={{ display: 'block', fontWeight: 400, fontSize: '.8em' }}>{app.maker}</span>}
                      </th>
                      <td>{d.label}</td>
                      <td>{d.policy}. <a href={d.url}>Read it</a></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p>
            We left out differences that Google&apos;s rules can explain, such as sharing you agreed to. An app that isn&apos;t listed here
            hasn&apos;t passed a test. We found no clear difference in the parts we compared.
          </p>
        </section>

        <section className="policy-section">
          <h2>What these labels don&apos;t tell you</h2>
          <p>
            Developers fill in this section themselves. Google says even its optional security review{' '}
            <a href="https://support.google.com/googleplay/answer/11416267?hl=en">doesn&apos;t check that it is accurate and complete</a>.
          </p>
          <p>
            &ldquo;Not shared&rdquo; also has a narrow meaning. An app doesn&apos;t have to declare data it passes to a company that processes
            it on the app&apos;s behalf, or sharing that you agreed to after a clear notice. Data that stays on your phone doesn&apos;t
            count as collected.
          </p>
          <p>
            Stardust shows why this matters. In July 2026 Mozilla&apos;s tests found it{' '}
            <a href="https://techcrunch.com/2026/07/16/period-tracker-stardust-shares-users-health-data-with-analytics-firm-says-mozilla-research">sending
            symptoms and birth control type to an analytics company</a>, RudderStack. Stardust says that company may not sell the data or use it
            for itself. On {CHECKED} its Google Play page said no data is shared with third parties. Both can be true under Google&apos;s
            definition.
          </p>
          <p>
            It works the other way too. An app that declares a lot may simply be careful with the form. So use the table to decide what to ask,
            and don&apos;t read it as proof that an app is safe or unsafe.
          </p>
        </section>

        <section className="policy-section">
          <h2>All {TOTAL} apps, most downloaded first</h2>
          <div className="compare-scroll" role="region" aria-label={`What ${TOTAL} period apps declare on Google Play`} tabIndex={0}>
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">App and maker</th>
                  <th scope="col">Downloads</th>
                  <th scope="col">May share</th>
                  <th scope="col">May collect</th>
                  <th scope="col">Encrypted when sent</th>
                  <th scope="col">You can ask for deletion</th>
                  <th scope="col">Ads</th>
                </tr>
              </thead>
              <tbody>
                {[...others, ours].map(app => (
                  <tr key={app.id} className={app === ours ? 'compare-ours' : undefined}>
                    <th scope="row">
                      <a href={play(app.id)} style={{ color: 'inherit' }}>{app.name}</a>
                      {app === ours
                        ? <span className="compare-badge">Our app, not counted</span>
                        : app.maker !== app.name && <span style={{ display: 'block', fontWeight: 400, fontSize: '.8em' }}>{app.maker}</span>}
                    </th>
                    <td>{downloads(app.downloads)}</td>
                    <td>{types(app.shares, app.sharesFirst)}</td>
                    <td>{types(app.collects, app.collectsFirst)}</td>
                    <td>{word[app.encrypted]}</td>
                    <td>{word[app.deletion]}</td>
                    <td>{app.ads ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            On a phone, swipe the table sideways to see all of it. &ldquo;Not stated&rdquo; means the page shows no line about it, which
            is normal for an app that says it collects nothing.
          </p>
          <p><a href="/data/period-app-privacy-2027-01.csv" download>Download the table as a CSV file</a>. You may use it freely if you link to this page.</p>
        </section>

        <section className="policy-section">
          <h2>How we did it</h2>
          <ol>
            <li><span>We started with period apps from web searches and followed Google Play&apos;s &ldquo;similar apps&rdquo; until no new ones turned up.</span></li>
            <li><span>We kept apps with at least 1,000 downloads that track periods, ovulation or the cycle. Other period apps exist that we didn&apos;t find.</span></li>
            <li><span>On {CHECKED} we read the public page of each one, in its English version for the United States.</span></li>
            <li><span>We copied what the Data safety summary says. It names the first types of data and counts the rest. The full list is under &ldquo;See details&rdquo; on each page.</span></li>
          </ol>
          <p>
            A program read the Google Play pages twice, with the same result. We then searched each privacy policy for what it says about collecting,
            sharing, location, encryption and deletion, and read each difference a second time. We did not install or test these apps.
          </p>
        </section>

        <section className="policy-section">
          <h2>What to check before you pick one</h2>
          <ul>
            <li>Open <strong>Data safety</strong>, then <strong>See details</strong>, and look for health information and location.</li>
            <li>Check if the app works without an account.</li>
            <li>Look for a way to export and delete your history before you add months of it.</li>
            <li>Look for an outside test. Mozilla <a href="https://www.mozillafoundation.org/en/nothing-personal/period-ovulation-trackers/">tested six period apps in 2026</a>.</li>
          </ul>
          <p>
            We also compare <Link href="/private-period-tracker-comparison">eight trackers in more detail</Link>, including backup, languages and
            where others beat Marea.
          </p>
        </section>

        <section className="policy-section">
          <h2>Where Marea stands</h2>
          <p>
            Marea says it collects nothing and shares nothing, and it does not ask Android for internet access.{' '}
            <Link href="/private-period-tracker">This page shows how to check that</Link>. It is small and new, with more than 100 downloads, it has no backup, and we
            know of no outside test of its privacy.
          </p>
          <p><PlayStoreLink source="privacy_study">See Marea on Google Play</PlayStoreLink></p>
          <p>
            Do you make one of these apps, or see a mistake? Write to <a href="mailto:hello@trackwithmarea.com">hello@trackwithmarea.com</a> and
            we will check it and correct it.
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
        <div>© 2027 Marea · Not a medical device · Not medical advice</div>
      </footer>
    </>
  )
}
