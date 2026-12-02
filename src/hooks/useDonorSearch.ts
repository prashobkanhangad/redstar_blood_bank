'use client'

import { useCallback, useEffect, useState } from 'react'
import { getDonors } from '@/lib/api'
import type { BloodGroup, Donor, DonorFilters } from '@/types/donor'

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
  const [results, setResults] = useState<Donor[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [isSearching, setIsSearching] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const fetchPage = useCallback(
    async (next: DonorFilters, pageNumber: number, append: boolean) => {
      if (append) {
        setIsLoadingMore(true)
      } else {
        setIsSearching(true)
      }

      try {
        const response = await getDonors({
          ...next,
          page: pageNumber,
          limit: PAGE_SIZE,
        })

        setResults((prev) =>
          append ? [...prev, ...response.data] : response.data
        )
        setTotal(response.total)
        setHasMore(response.hasMore)
        setPage(response.page)
      } catch {
        if (!append) {
          setResults([])
          setTotal(0)
          setHasMore(false)
          setPage(1)
        }
      } finally {
        setIsSearching(false)
        setIsLoadingMore(false)
      }
    },
    []
  )

  useEffect(() => {
    void fetchPage(appliedFilters, 1, false)
  }, [appliedFilters, fetchPage])

  function updateFilter<K extends keyof DonorFilters>(
    key: K,
    value: DonorFilters[K]
  ) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function applyFilters(next: DonorFilters) {
    setFilters(next)
    setAppliedFilters(next)
  }

  function search() {
    applyFilters(filters)
  }

  function clearFilters() {
    applyFilters(defaultFilters)
  }

  function loadMore() {
    if (!hasMore || isLoadingMore || isSearching) return
    void fetchPage(appliedFilters, page + 1, true)
  }

  function setBloodGroupAndSearch(group: BloodGroup | 'all') {
    applyFilters({ ...filters, bloodGroup: group })
  }

  function patchAndSearch(patch: Partial<DonorFilters>) {
    applyFilters({ ...filters, ...patch })
  }

  return {
    filters,
    appliedFilters,
    results,
    visibleResults: results,
    hasMore,
    isSearching,
    isLoadingMore,
    updateFilter,
    search,
    clearFilters,
    loadMore,
    setBloodGroupAndSearch,
    patchAndSearch,
    total,
  }
}
