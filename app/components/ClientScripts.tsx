'use client'

import { useEffect } from 'react'
import { track } from '@/lib/mixpanel'

export default function ClientScripts() {
  useEffect(() => {
    /* ── Hamburger menu ── */
    const hamburger = document.getElementById('nav-hamburger')
    const navLinks = document.getElementById('nav-links')
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open')
        hamburger.classList.toggle('open', isOpen)
        hamburger.setAttribute('aria-expanded', String(isOpen))
        document.body.style.overflow = isOpen ? 'hidden' : ''
      })
      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('open')
          hamburger.classList.remove('open')
          hamburger.setAttribute('aria-expanded', 'false')
          document.body.style.overflow = ''
        })
      })
    }

    /* ── FAQ accordion ── */
    document.querySelectorAll('.faq-q').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.parentElement
        if (!item) return
        const wasOpen = item.classList.contains('open')
        document.querySelectorAll('.faq-item.open').forEach(i => {
          i.classList.remove('open')
          i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false')
        })
        if (!wasOpen) {
          item.classList.add('open')
          q.setAttribute('aria-expanded', 'true')
          track('faq_opened', { question: q.textContent })
        }
      })
    })

    /* ── Anchor smooth scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href')
        if (!href) return
        const target = document.querySelector(href)
        if (!target) return
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      })
    })

    /* ── Nav scroll ── */
    const nav = document.getElementById('main-nav')
    const onScroll = () => {
      if (nav) nav.classList.toggle('solid', window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    /* ── Scroll reveal ── */
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.1 })
    document.querySelectorAll('.r').forEach(el => revealObs.observe(el))

    /* ── Links and buttons marked with data-track ── */
    const onTrackedClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-track]')
      if (el) track('button_clicked', { button: el.dataset.track })
    }
    document.addEventListener('click', onTrackedClick)

    /* ── Embedded Google Forms ── */
    // The form loads when its modal first opens. We can't see inside it, but sending it loads
    // Google's confirmation page, so the second load means the form was submitted.
    const loadForm = (modalId: string, form: string) => {
      const iframe = document.querySelector<HTMLIFrameElement>(`#${modalId} iframe`)
      if (!iframe?.dataset.src || iframe.src) return
      let loads = 0
      iframe.addEventListener('load', () => {
        loads += 1
        if (loads === 2) track('form_submitted', { form })
      })
      iframe.src = iframe.dataset.src
    }

    /* ── Feedback form modal ── */
    const openFeedback = (e: Event) => {
      e.preventDefault()
      document.getElementById('feedback-modal')?.classList.add('open')
      document.getElementById('feedback-modal-backdrop')?.classList.add('open')
      document.body.style.overflow = 'hidden'
      loadForm('feedback-modal', 'feedback')
      track('feedback_modal_opened')
    }
    const closeFeedback = () => {
      document.getElementById('feedback-modal')?.classList.remove('open')
      document.getElementById('feedback-modal-backdrop')?.classList.remove('open')
      document.body.style.overflow = ''
    }

    document.getElementById('feedback-modal-backdrop')?.addEventListener('click', closeFeedback)
    document.getElementById('feedback-modal-close')?.addEventListener('click', closeFeedback)
    document.getElementById('feedback-trigger')?.addEventListener('click', openFeedback)

    /* ── Interest / waitlist modal ── */
    const openInterest = (source: string) => {
      document.getElementById('interest-modal')?.classList.add('open')
      document.getElementById('interest-modal-backdrop')?.classList.add('open')
      document.body.style.overflow = 'hidden'
      loadForm('interest-modal', 'ios_interest')
      track('cta_clicked', { source })
      track('interest_modal_opened', { source })
    }
    const closeInterest = () => {
      document.getElementById('interest-modal')?.classList.remove('open')
      document.getElementById('interest-modal-backdrop')?.classList.remove('open')
      document.body.style.overflow = ''
    }

    document.getElementById('interest-modal-backdrop')?.addEventListener('click', closeInterest)
    document.getElementById('interest-modal-close')?.addEventListener('click', closeInterest)
    document.getElementById('interest-trigger-apple')?.addEventListener('click', () => openInterest('cta_ios'))
    document.getElementById('interest-trigger-apple-hero')?.addEventListener('click', () => openInterest('hero_ios'))

    /* ── Store link tracking ── */
    const trackPlayStore = (source: string) => () => {
      track('store_link_clicked', { store: 'google_play', source })
    }
    document.getElementById('store-trigger-play')?.addEventListener('click', trackPlayStore('cta'))
    document.getElementById('store-trigger-play-hero')?.addEventListener('click', trackPlayStore('hero'))

    /* ── Keyboard escape ── */
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeFeedback(); closeInterest() }
    }
    document.addEventListener('keydown', onKeydown)

    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKeydown)
      document.removeEventListener('click', onTrackedClick)
      revealObs.disconnect()
    }
  }, [])

  return null
}
