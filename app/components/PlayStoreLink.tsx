'use client'

import type { ReactNode } from 'react'
import { track } from '@/lib/mixpanel'
import { PLAY_STORE_URL } from '@/lib/site'

interface Props {
  source: string
  className?: string
  children: ReactNode
}

export default function PlayStoreLink({ source, className, children }: Props) {
  // Play Console reads the referrer, so installs can be traced to the page that sent them.
  const referrer = new URLSearchParams({ utm_source: 'trackwithmarea.com', utm_medium: 'website', utm_campaign: source })
  return (
    <a
      href={`${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer.toString())}`}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('store_link_clicked', { store: 'google_play', source })}
    >
      {children}
    </a>
  )
}
