'use client'

import { Filter, RotateCcw, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { BLOOD_GROUPS, type DonorFilters } from '@/types/donor'
import { cn } from '@/lib/utils'

interface DonorSearchFiltersProps {
  filters: DonorFilters
  onChange: <K extends keyof DonorFilters>(key: K, value: DonorFilters[K]) => void
  onSearch: () => void
  onClear: () => void
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
}

export function DonorSearchFilters({
  filters,
  onChange,
  onSearch,
  onClear,
  mobileOpen,
  onMobileOpenChange,
}: DonorSearchFiltersProps) {
  const form = (
    <div className="space-y-4">
      <div>
        <Label className="mb-2 block">Blood Group</Label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChange('bloodGroup', 'all')}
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
              onClick={() => onChange('bloodGroup', group)}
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
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="location" className="mb-2 block">
            Location
          </Label>
          <Input
            id="location"
            placeholder="Village, city or area…"
            value={filters.location}
            onChange={(e) => onChange('location', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSearch()
            }}
          />
        </div>

        <div>
          <Label className="mb-2 block">Availability</Label>
          <Select
            value={filters.availability}
            onValueChange={(value) =>
              onChange('availability', value as DonorFilters['availability'])
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="all">All Donors</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Sort By</Label>
        <Select
          value={filters.sortBy}
          onValueChange={(value) =>
            onChange('sortBy', value as DonorFilters['sortBy'])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="availability">Availability first</SelectItem>
            <SelectItem value="location">Nearest location (A–Z)</SelectItem>
            <SelectItem value="name">Name (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          className="w-full sm:flex-1"
          onClick={() => {
            onSearch()
            onMobileOpenChange(false)
          }}
        >
          <Search className="h-4 w-4" />
          Search Donors
        </Button>
        <Button
          variant="outline"
          className="w-full sm:w-auto"
          onClick={() => {
            onClear()
            onMobileOpenChange(false)
          }}
        >
          <RotateCcw className="h-4 w-4" />
          Clear
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop / tablet panel */}
      <div className="hidden rounded-2xl border border-border bg-white p-5 shadow-sm md:block">
        <div className="mb-4 flex items-center gap-2">
          <Filter className="h-4 w-4 text-brand" />
          <h2 className="text-base font-bold text-ink">Search Filters</h2>
        </div>
        {form}
      </div>

      {/* Mobile trigger */}
      <div className="md:hidden">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => onMobileOpenChange(true)}
        >
          <Filter className="h-4 w-4" />
          Filters
          {filters.bloodGroup !== 'all' && (
            <span className="rounded-md bg-brand-light px-1.5 py-0.5 text-[10px] font-bold text-brand">
              {filters.bloodGroup}
            </span>
          )}
        </Button>
      </div>

      {/* Mobile bottom sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink/50"
            aria-label="Close filters"
            onClick={() => onMobileOpenChange(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-safe animate-slide-up">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Search Filters</h2>
              <button
                type="button"
                className="rounded-lg p-2 text-ink-muted hover:bg-slate-100"
                onClick={() => onMobileOpenChange(false)}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {form}
          </div>
        </div>
      )}
    </>
  )
}
