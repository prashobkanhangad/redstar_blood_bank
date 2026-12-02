export const BLOOD_GROUPS = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
] as const

export type BloodGroup = (typeof BLOOD_GROUPS)[number]

export type Gender = 'Male' | 'Female' | 'Other' | 'Prefer not to say'

export interface Donor {
  id: string
  name: string
  bloodGroup: BloodGroup
  location: string
  area: string
  phone: string
  lastDonation: string | null
  available: boolean
  gender?: Gender
  age?: number
  notes?: string
}

export interface DonorFilters {
  bloodGroup: BloodGroup | 'all'
  location: string
  availability: 'available' | 'all'
  sortBy: 'availability' | 'location' | 'name'
  page?: number
  limit?: number
}

export interface PaginatedDonors {
  data: Donor[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface DonorRegistrationInput {
  fullName: string
  mobile: string
  bloodGroup: BloodGroup
  village: string
  dateOfBirth: string
  gender?: Gender | ''
  lastDonation?: string
  available?: boolean
  consent: boolean
}

export interface BloodGroupStat {
  group: BloodGroup
  count: number
}

export interface CommunityStats {
  totalDonors: number
  bloodGroupsAvailable: number
  areasCovered: number
}
