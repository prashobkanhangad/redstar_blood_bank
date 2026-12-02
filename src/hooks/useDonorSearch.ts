import { useMemo, useState } from 'react'
import { filterDonors } from '@/data/donors'
import type { BloodGroup, DonorFilters } from '@/types/donor'

const PAGE_SIZE = 6

const defaultFilters: DonorFilters = {
  bloodGroup: 'all',
  location: '',
  availability: 'available',
  sortBy: 'availability',
}

export function useDonorSearch(initialBloodGroup?: BloodGroup | 'all') {
  const [filters, setFilters] = useState<DonorFilters>({
    ...defaultFilters,
    bloodGroup: initialBloodGroup ?? 'all',
  })
  const [appliedFilters, setAppliedFilters] = useState<DonorFilters>({
    ...defaultFilters,
    bloodGroup: initialBloodGroup ?? 'all',
  })
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isSearching, setIsSearching] = useState(false)

  const results = useMemo(
    () => filterDonors(appliedFilters),
    [appliedFilters]
  )

  const visibleResults = results.slice(0, visibleCount)
  const hasMore = visibleCount < results.length

  function updateFilter<K extends keyof DonorFilters>(
    key: K,
    value: DonorFilters[K]
  ) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function applyFilters(next: DonorFilters, withLoading = true) {
    setFilters(next)
    if (withLoading) {
      setIsSearching(true)
      window.setTimeout(() => {
        setAppliedFilters(next)
        setVisibleCount(PAGE_SIZE)
        setIsSearching(false)
      }, 280)
    } else {
      setAppliedFilters(next)
      setVisibleCount(PAGE_SIZE)
    }
  }

  function search() {
    applyFilters(filters, true)
  }

  function clearFilters() {
    applyFilters(defaultFilters, false)
  }

  function loadMore() {
    setVisibleCount((prev) => prev + PAGE_SIZE)
  }

  function setBloodGroupAndSearch(group: BloodGroup | 'all') {
    applyFilters({ ...filters, bloodGroup: group }, false)
  }

  function patchAndSearch(patch: Partial<DonorFilters>, withLoading = false) {
    applyFilters({ ...filters, ...patch }, withLoading)
  }

  return {
    filters,
    appliedFilters,
    results,
    visibleResults,
    hasMore,
    isSearching,
    updateFilter,
    search,
    clearFilters,
    loadMore,
    setBloodGroupAndSearch,
    patchAndSearch,
    total: results.length,
  }
}
