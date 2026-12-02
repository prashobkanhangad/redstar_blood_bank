import mongoose from 'mongoose'
import { DonorModel } from '../models/Donor.js'
import {
  BLOOD_GROUPS,
  type BloodGroup,
  type Donor,
  type DonorFilters,
  type DonorRegistrationInput,
  type PaginatedDonors,
} from '../types/donor.js'
import { calcAgeFromDob, escapeRegExp } from '../utils/age.js'

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 6
const MAX_LIMIT = 50

function toDonor(doc: InstanceType<typeof DonorModel>): Donor {
  return doc.toJSON() as unknown as Donor
}

function buildQuery(filters: DonorFilters = {}) {
  const bloodGroup = filters.bloodGroup ?? 'all'
  const availability = filters.availability ?? 'all'
  const location = filters.location?.trim() ?? ''

  const query: Record<string, unknown> = {}

  if (bloodGroup !== 'all') {
    query.bloodGroup = bloodGroup
  }

  if (availability === 'available') {
    query.available = true
  }

  if (location) {
    const safe = escapeRegExp(location)
    query.$or = [
      { location: { $regex: safe, $options: 'i' } },
      { area: { $regex: safe, $options: 'i' } },
    ]
  }

  return query
}

function buildSort(
  sortBy: DonorFilters['sortBy'] = 'availability'
): Record<string, 1 | -1> {
  switch (sortBy) {
    case 'location':
      return { location: 1, name: 1 }
    case 'name':
      return { name: 1 }
    case 'availability':
    default:
      return { available: -1, name: 1 }
  }
}

export async function getAllDonors(): Promise<Donor[]> {
  const docs = await DonorModel.find().sort({ available: -1, name: 1 }).exec()
  return docs.map(toDonor)
}

export async function getDonorById(id: string): Promise<Donor | null> {
  if (!id.match(/^[a-f\d]{24}$/i)) return null
  const doc = await DonorModel.findById(id).exec()
  return doc ? toDonor(doc) : null
}

export async function filterDonors(
  filters: DonorFilters = {}
): Promise<PaginatedDonors> {
  const page = Math.max(1, Number(filters.page) || DEFAULT_PAGE)
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Number(filters.limit) || DEFAULT_LIMIT)
  )
  const skip = (page - 1) * limit

  const query = buildQuery(filters)
  const sort = buildSort(filters.sortBy)

  const [total, docs] = await Promise.all([
    DonorModel.countDocuments(query),
    DonorModel.find(query).sort(sort).skip(skip).limit(limit).exec(),
  ])

  const data = docs.map(toDonor)

  return {
    data,
    total,
    page,
    limit,
    hasMore: skip + data.length < total,
  }
}

export async function getCommunityStats() {
  const [totalDonors, groups, locations] = await Promise.all([
    DonorModel.countDocuments(),
    DonorModel.distinct('bloodGroup'),
    DonorModel.distinct('location'),
  ])

  return {
    totalDonors,
    bloodGroupsAvailable: groups.length,
    areasCovered: locations.length,
  }
}

export async function getBloodGroupStats() {
  const counts = await DonorModel.aggregate<{ _id: BloodGroup; count: number }>([
    { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
  ])

  const countMap = new Map(counts.map((c) => [c._id, c.count]))

  return BLOOD_GROUPS.map((group) => ({
    group,
    count: countMap.get(group) ?? 0,
  }))
}

export class DuplicateDonorError extends Error {
  constructor() {
    super('A donor with this mobile number is already registered')
    this.name = 'DuplicateDonorError'
  }
}

export async function createDonor(
  input: DonorRegistrationInput
): Promise<Donor> {
  try {
    const doc = await DonorModel.create({
      name: input.fullName.trim(),
      bloodGroup: input.bloodGroup,
      location: input.village.trim(),
      area: 'Kanhangad',
      phone: input.mobile.trim(),
      lastDonation: input.lastDonation?.trim() || null,
      available: input.available ?? true,
      gender: input.gender || undefined,
      age: calcAgeFromDob(input.dateOfBirth),
      dateOfBirth: input.dateOfBirth,
    })

    return toDonor(doc)
  } catch (err) {
    if (
      err instanceof mongoose.mongo.MongoServerError &&
      err.code === 11000
    ) {
      throw new DuplicateDonorError()
    }
    throw err
  }
}

export function isValidBloodGroup(value: string): value is BloodGroup {
  return (BLOOD_GROUPS as readonly string[]).includes(value)
}
