import type {
  BloodGroup,
  BloodGroupStat,
  CommunityStats,
  Donor,
  DonorFilters,
  DonorRegistrationInput,
  PaginatedDonors,
} from '@/types/donor'

/** Same-origin API (Next.js route handlers). Optional override for special cases. */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ''

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(
      typeof data?.message === 'string' ? data.message : 'Request failed'
    )
  }

  return data as T
}

export function getCommunityStats(): Promise<CommunityStats> {
  return request<CommunityStats>('/api/stats')
}

export function getBloodGroupStats(): Promise<BloodGroupStat[]> {
  return request<BloodGroupStat[]>('/api/blood-groups')
}

export function getDonors(
  filters: Partial<DonorFilters> = {}
): Promise<PaginatedDonors> {
  const params = new URLSearchParams()
  if (filters.bloodGroup && filters.bloodGroup !== 'all') {
    params.set('bloodGroup', filters.bloodGroup)
  }
  if (filters.location?.trim()) {
    params.set('location', filters.location.trim())
  }
  if (filters.availability) {
    params.set('availability', filters.availability)
  }
  if (filters.sortBy) {
    params.set('sortBy', filters.sortBy)
  }
  if (filters.page) {
    params.set('page', String(filters.page))
  }
  if (filters.limit) {
    params.set('limit', String(filters.limit))
  }
  const qs = params.toString()
  return request<PaginatedDonors>(`/api/donors${qs ? `?${qs}` : ''}`)
}

export function getDonorById(id: string): Promise<Donor> {
  return request<Donor>(`/api/donors/${id}`)
}

export function registerDonor(
  input: DonorRegistrationInput
): Promise<{ message: string; donor: Donor }> {
  return request<{ message: string; donor: Donor }>('/api/donors', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export type TrafficType = 'page_view' | 'call' | 'whatsapp'

export interface TrafficPayload {
  type: TrafficType
  path?: string
  donorId?: string
  donorName?: string
  phone?: string
  source?: string
  referrer?: string
}

/** Fire-and-forget traffic logging; never blocks UI. */
export function trackTraffic(payload: TrafficPayload): void {
  if (typeof window === 'undefined') return

  const body = JSON.stringify({
    ...payload,
    path: payload.path ?? window.location.pathname,
    referrer: payload.referrer ?? (document.referrer || undefined),
  })

  void fetch(`${API_URL}/api/traffic`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => undefined)
}

export function isValidBloodGroup(value: string): value is BloodGroup {
  return ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].includes(value)
}
