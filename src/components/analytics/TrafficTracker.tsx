'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackTraffic } from '@/lib/api'

export function TrafficTracker() {
  const pathname = usePathname()
  const lastTracked = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname) return
    // Avoid duplicate page_view in React Strict Mode (dev double-mount).
    if (lastTracked.current === pathname) return
    lastTracked.current = pathname
    trackTraffic({ type: 'page_view', path: pathname })
  }, [pathname])

  return null
}
