import { NavLink } from 'react-router-dom'
import { HeartHandshake, Home, Info, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/donors', label: 'Find', icon: Search, end: false },
  { to: '/register', label: 'Register', icon: HeartHandshake, end: false },
  { to: '/about', label: 'About', icon: Info, end: false },
]

export function MobileBottomNavigation() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur-md pb-safe md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-4 px-1 pt-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[11px] font-semibold transition-colors',
                isActive ? 'text-brand' : 'text-ink-muted'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-xl transition-colors',
                    isActive ? 'bg-brand-light' : 'bg-transparent'
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
