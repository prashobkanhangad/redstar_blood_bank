import { Link } from 'react-router-dom'
import { Droplet } from 'lucide-react'
import type { BloodGroup } from '@/types/donor'

interface BloodGroupCardProps {
  group: BloodGroup
  count: number
  index?: number
}

export function BloodGroupCard({
  group,
  count,
  index = 0,
}: BloodGroupCardProps) {
  return (
    <Link
      to={`/donors?bloodGroup=${encodeURIComponent(group)}`}
      className="group relative overflow-hidden rounded-2xl border border-border bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 active:scale-[0.98] sm:p-5"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-brand-light/60 transition-transform group-hover:scale-110" />
      <div className="relative">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
            <Droplet className="h-4 w-4" fill="currentColor" />
          </span>
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-ink-muted">
            {count} {count === 1 ? 'donor' : 'donors'}
          </span>
        </div>
        <p className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {group}
        </p>
        <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
          Tap to find donors
        </p>
      </div>
    </Link>
  )
}
