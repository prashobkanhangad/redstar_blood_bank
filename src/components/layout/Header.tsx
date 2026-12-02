'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Droplets, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/donors', label: 'Find Donors' },
  { to: '/register', label: 'Become a Donor' },
  { to: '/about', label: 'About Us' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  function isActive(path: string) {
    const current = pathname ?? '/'
    if (path === '/') return current === '/'
    return current.startsWith(path)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
            <Droplets className="h-5 w-5" fill="currentColor" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold leading-tight text-ink sm:text-base">
              Red Star Youth Center
            </p>
            <p className="text-[11px] font-medium text-ink-muted sm:text-xs">
              North Kottachery Blood Bank
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              href={item.to}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive(item.to)
                  ? 'bg-brand-light text-brand-dark'
                  : 'text-ink-muted hover:bg-slate-100 hover:text-ink'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" size="sm">
            <Link href="/donors">Find Blood Donors</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-4 py-3 lg:hidden animate-fade-in">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-xl px-3 py-3 text-sm font-semibold',
                  isActive(item.to)
                    ? 'bg-brand-light text-brand-dark'
                    : 'text-ink hover:bg-slate-50'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 w-full" onClick={() => setOpen(false)}>
              <Link href="/donors">Find Blood Donors</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
