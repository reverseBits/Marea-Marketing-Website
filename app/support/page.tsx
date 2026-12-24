import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Support | Marea',
  description: 'Get help with the Marea app: contact details and answers to common questions.',
}

export default function SupportPage() {
  return (
    <>
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 6vw', background: 'rgba(255,250,246,.95)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(167,98,98,.1)' }}>
        <Link href="/" className="nav-logo">
          <svg height="22" viewBox="175 428 705 157" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 'auto', display: 'block' }}>
            <g transform="translate(109.5, 397.0) scale(1.15)">
              <path d="M 70,150 C 110,150 135,100 165,100 S 210,150 235,150 C 280,150 315,70 358,70 S 405,150 430,150 C 475,150 535,102 590,70 C 610,60 625,54 630,52" fill="none" stroke="#7A4545" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="650" cy="46" r="13" fill="#7A4545" />
            </g>
          </svg>
          <span className="nav-wordmark">Marea</span>
        </Link>
        <ul className="nav-links">
          <li><Link href="/" style={{ textDecoration: 'none', fontSize: '.875rem', color: 'var(--text-sub)', fontWeight: 400 }}>Home</Link></li>
          <li><Link href="/privacy-policy" style={{ textDecoration: 'none', fontSize: '.875rem', color: 'var(--text-sub)', fontWeight: 400 }}>Privacy Policy</Link></li>
          <li><Link href="/data-deletion" style={{ textDecoration: 'none', fontSize: '.875rem', color: 'var(--text-sub)', fontWeight: 400 }}>Data Deletion</Link></li>
          <li><Link href="/support" style={{ textDecoration: 'none', fontSize: '.875rem', color: 'var(--rose-dark)', fontWeight: 600 }}>Support</Link></li>
        </ul>
      </nav>

      <div className="page-wrap">
        <h1 className="page-title">Support</h1>
        <p className="page-meta">Help with the Marea app on iPhone and Android</p>

        <section className="policy-section" id="contact">
          <h2>Contact Us</h2>
          <p>Email us at <a href="mailto:hello@trackwithmarea.com?subject=Marea%20support">hello@trackwithmarea.com</a> with questions, problems, or feedback. It helps to include your phone model and a short description of what happened.</p>
          <p>Marea has no accounts or servers, so we cannot see your data. Please do not include health details you would rather keep private.</p>
          <p>Phone: <a href="tel:+919898472198">+91 98984 72198</a><br />
            Address: 520, Fortune Business Hub, Nr. Satyamev Elysium, Shilaj Daskroi, Ahmedabad, Gujarat - 380059, India</p>
        </section>

        <section className="policy-section" id="questions">
          <h2>Common Questions</h2>

          <h3>How do I change my period date or cycle length?</h3>
          <p>Open the <strong>Cycle</strong> tab and tap the date your last period started. You can change your period duration and cycle length on the same screen.</p>

          <h3>Why am I not getting reminders?</h3>
          <p>In Marea, open <strong>Profile</strong> and check that reminders are on. Then check that notifications are allowed for Marea in your phone&apos;s Settings.</p>

          <h3>How do I turn App Lock on or off?</h3>
          <p>Open <strong>Profile</strong> and use the <strong>App lock</strong> switch under Security. App Lock uses your phone&apos;s own Face ID, fingerprint, or passcode.</p>

          <h3>When do Insights appear?</h3>
          <p>Insights need at least two logged cycles. Regular daily check-ins give Marea more to work with.</p>

          <h3>Can I move my data to a new phone?</h3>
          <p>Not at the moment. Your data is stored only on your device and is excluded from cloud backups, so it does not transfer to a new phone.</p>

          <h3>How do I delete my data?</h3>
          <p>Uninstall the app. See the <Link href="/data-deletion">Data Deletion page</Link> for the steps.</p>

          <h3>Is Marea a medical app?</h3>
          <p>No. Marea is a personal tracking tool, not a medical device, and its predictions are estimates. Do not use it for contraception. For medical concerns, speak to a doctor.</p>
        </section>
      </div>

      <footer className="legal-footer">
        <div className="footer-inner">
          <div className="footer-brand">Marea</div>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/data-deletion">Data Deletion</Link></li>
            <li><Link href="/support">Support</Link></li>
          </ul>
          <p className="footer-copy">© 2026 Marea. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
