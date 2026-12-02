'use client'

import { BLOOD_GROUPS, type DonorFilters } from '@/types/donor'
import { cn } from '@/lib/utils'

interface DonorSearchFiltersProps {
  filters: DonorFilters
  onSelectBloodGroup: (bloodGroup: DonorFilters['bloodGroup']) => void
}

export function DonorSearchFilters({
  filters,
  onSelectBloodGroup,
}: DonorSearchFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelectBloodGroup('all')}
        className={cn(
          'rounded-xl px-3 py-2 text-xs font-bold transition',
          filters.bloodGroup === 'all'
            ? 'bg-brand text-white'
            : 'bg-slate-100 text-ink-muted hover:bg-slate-200'
        )}
      >
        All
      </button>
      {BLOOD_GROUPS.map((group) => (
        <button
          key={group}
          type="button"
          onClick={() => onSelectBloodGroup(group)}
          className={cn(
            'rounded-xl px-3 py-2 text-xs font-bold transition',
            filters.bloodGroup === group
              ? 'bg-brand text-white'
              : 'bg-slate-100 text-ink-muted hover:bg-slate-200'
          )}
        >
          {group}
        </button>
      ))}
    </div>
  )
}
