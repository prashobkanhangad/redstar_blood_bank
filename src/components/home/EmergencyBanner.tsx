import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'

export function EmergencyBanner() {
  return (
    <div className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 animate-pulse-soft" />
          <p className="text-sm font-medium leading-snug">
            Urgent blood requirement? Search available donors instantly and call
            them directly.
          </p>
        </div>
        <Link
          to="/donors?availability=available"
          className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-brand-dark transition hover:bg-brand-light"
        >
          Find Available Donors
        </Link>
      </div>
    </div>
  )
}
