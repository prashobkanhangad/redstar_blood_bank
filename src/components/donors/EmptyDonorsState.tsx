'use client'

import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyDonorsStateProps {
  onClear: () => void
}

export function EmptyDonorsState({ onClear }: EmptyDonorsStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
        <SearchX className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-bold text-ink">No donors found</h3>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">
        Try another blood group, broaden the location, or include all donors —
        not just those marked available.
      </p>
      <Button variant="outline" className="mt-5" onClick={onClear}>
        Clear Filters
      </Button>
    </div>
  )
}
