'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { DonorCard } from '@/components/donors/DonorCard'
import { DonorCardSkeleton } from '@/components/donors/DonorCardSkeleton'
import { DonorDetailsModal } from '@/components/donors/DonorDetailsModal'
import { DonorSearchFilters } from '@/components/donors/DonorSearchFilters'
import { EmptyDonorsState } from '@/components/donors/EmptyDonorsState'
import { Button } from '@/components/ui/button'
import { useDonorSearch } from '@/hooks/useDonorSearch'
import { isValidBloodGroup } from '@/lib/api'
import type { Donor, DonorFilters } from '@/types/donor'

export function DonorsPage() {
  const searchParams = useSearchParams()
  const bloodParam = searchParams?.get('bloodGroup') ?? null
  const availabilityParam = searchParams?.get('availability') ?? null

  const initialFilters = useMemo(() => {
    const next: Partial<DonorFilters> = {}
    if (bloodParam && isValidBloodGroup(bloodParam)) {
      next.bloodGroup = bloodParam
    }
    if (availabilityParam === 'available' || availabilityParam === 'all') {
      next.availability = availabilityParam
    }
    return next
  }, [bloodParam, availabilityParam])

  const {
    filters,
    appliedFilters,
    visibleResults,
    hasMore,
    isSearching,
    updateFilter,
    search,
    clearFilters,
    loadMore,
    isLoadingMore,
    patchAndSearch,
    error,
    total,
  } = useDonorSearch(initialFilters)

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const skipUrlSync = useRef(true)

  useEffect(() => {
    if (skipUrlSync.current) {
      skipUrlSync.current = false
      return
    }

    const patch: Partial<DonorFilters> = {}
    if (bloodParam && isValidBloodGroup(bloodParam)) {
      if (appliedFilters.bloodGroup !== bloodParam) {
        patch.bloodGroup = bloodParam
      }
    }
    if (availabilityParam === 'available' || availabilityParam === 'all') {
      if (appliedFilters.availability !== availabilityParam) {
        patch.availability = availabilityParam
      }
    }

    if (Object.keys(patch).length > 0) {
      patchAndSearch(patch)
    }
  }, [bloodParam, availabilityParam, appliedFilters, patchAndSearch])

  function openDetails(donor: Donor) {
    setSelectedDonor(donor)
    setDetailsOpen(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
          Directory
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Find Blood Donors
        </h1>
        <p className="mt-2 text-sm text-ink-muted sm:text-base">
          Filter by blood group and location across North Kottachery. Call or WhatsApp
          donors directly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <DonorSearchFilters
            filters={filters}
            onChange={updateFilter}
            onSearch={search}
            onClear={clearFilters}
            mobileOpen={mobileFiltersOpen}
            onMobileOpenChange={setMobileFiltersOpen}
          />
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink-muted">
              {isSearching ? (
                'Searching…'
              ) : (
                <>
                  <span className="font-bold text-ink">{total}</span>{' '}
                  {total === 1 ? 'donor' : 'donors'} found
                </>
              )}
            </p>
          </div>

          {isSearching ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <DonorCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
              <h3 className="text-lg font-bold text-ink">Couldn’t load donors</h3>
              <p className="mt-2 max-w-sm text-sm text-ink-muted">{error}</p>
              <Button variant="outline" className="mt-5" onClick={search}>
                Try again
              </Button>
            </div>
          ) : total === 0 ? (
            <EmptyDonorsState onClear={clearFilters} />
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                {visibleResults.map((donor) => (
                  <DonorCard
                    key={donor.id}
                    donor={donor}
                    onViewDetails={openDetails}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="mt-6 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={loadMore}
                    disabled={isLoadingMore}
                  >
                    {isLoadingMore ? 'Loading…' : 'Load More Donors'}
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <DonorDetailsModal
        donor={selectedDonor}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </div>
  )
}
