import donorsJson from './donors.json'
import type {
  BloodGroup,
  BloodGroupStat,
  CommunityStats,
  Donor,
  DonorFilters,
} from '@/types/donor'
import { BLOOD_GROUPS } from '@/types/donor'

export const donors: Donor[] = donorsJson as Donor[]

export const NORTH_KOTTACHERY_LOCATIONS = ['North Kottachery'] as const

export function getBloodGroupStats(): BloodGroupStat[] {
  return BLOOD_GROUPS.map((group) => ({
    group,
    count: donors.filter((d) => d.bloodGroup === group).length,
  }))
}

export function getCommunityStats(): CommunityStats {
  const areas = new Set(donors.map((d) => d.location))
  const groupsWithDonors = new Set(donors.map((d) => d.bloodGroup))
  return {
    totalDonors: donors.length,
    bloodGroupsAvailable: groupsWithDonors.size,
    areasCovered: areas.size,
  }
}

export function getDonorById(id: string): Donor | undefined {
  return donors.find((d) => d.id === id)
}

export function filterDonors(filters: DonorFilters): Donor[] {
  let results = [...donors]

  if (filters.bloodGroup !== 'all') {
    results = results.filter((d) => d.bloodGroup === filters.bloodGroup)
  }

  if (filters.location.trim()) {
    const q = filters.location.trim().toLowerCase()
    results = results.filter(
      (d) =>
        d.location.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q)
    )
  }

  if (filters.availability === 'available') {
    results = results.filter((d) => d.available)
  }

  switch (filters.sortBy) {
    case 'availability':
      results.sort((a, b) => Number(b.available) - Number(a.available) || a.name.localeCompare(b.name))
      break
    case 'location':
      results.sort((a, b) => a.location.localeCompare(b.location) || a.name.localeCompare(b.name))
      break
    case 'name':
      results.sort((a, b) => a.name.localeCompare(b.name))
      break
  }

  return results
}

export function isValidBloodGroup(value: string): value is BloodGroup {
  return (BLOOD_GROUPS as readonly string[]).includes(value)
}
