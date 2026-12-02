'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { DonorCard } from '@/components/donors/DonorCard'
import { DonorCardSkeleton } from '@/components/donors/DonorCardSkeleton'
import { DonorDetailsModal } from '@/components/donors/DonorDetailsModal'
import { DonorSearchFilters } from '@/components/donors/DonorSearchFilters'
import { EmptyDonorsState } from '@/components/donors/EmptyDonorsState'
import { Button } from '@/components/ui/button'
import { useDonorSearch } from '@/hooks/useDonorSearch'
import { isValidBloodGroup } from '@/lib/api'
import type { Donor } from '@/types/donor'

export function DonorsPage() {
  const searchParams = useSearchParams()
  const bloodParam = searchParams?.get('bloodGroup') ?? null
  const availabilityParam = searchParams?.get('availability') ?? null

  const initialGroup =
    bloodParam && isValidBloodGroup(bloodParam) ? bloodParam : 'all'

  const {
    filters,
    visibleResults,
    hasMore,
    isSearching,
    updateFilter,
    search,
    clearFilters,
    loadMore,
    isLoadingMore,
    setBloodGroupAndSearch,
    patchAndSearch,
    total,
  } = useDonorSearch(initialGroup)

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    if (bloodParam && isValidBloodGroup(bloodParam)) {
      setBloodGroupAndSearch(bloodParam)
    }
  }, [bloodParam]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (availabilityParam === 'available' || availabilityParam === 'all') {
      patchAndSearch({ availability: availabilityParam })
    }
  }, [availabilityParam]) // eslint-disable-line react-hooks/exhaustive-deps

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
