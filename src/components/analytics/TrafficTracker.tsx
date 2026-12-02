'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { trackTraffic } from '@/lib/api'

export function TrafficTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname) return
    trackTraffic({ type: 'page_view', path: pathname })
  }, [pathname])

  return null
}
