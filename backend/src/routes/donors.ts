import { Router } from 'express'
import { z } from 'zod'
import { validateBody } from '../middleware/validate.js'
import {
  createDonor,
  DuplicateDonorError,
  filterDonors,
  getBloodGroupStats,
  getCommunityStats,
  getDonorById,
  isValidBloodGroup,
} from '../services/donorService.js'
import { BLOOD_GROUPS, type BloodGroup } from '../types/donor.js'
import { calcAgeFromDob } from '../utils/age.js'

const router = Router()

const registerSchema = z.object({
  fullName: z.string().trim().min(3, 'Full name is required'),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  bloodGroup: z.enum(BLOOD_GROUPS),
  village: z.string().trim().min(2, 'Village / area is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z
    .enum(['Male', 'Female', 'Other', 'Prefer not to say', ''])
    .optional(),
  lastDonation: z.string().optional(),
  available: z.boolean().optional().default(true),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required' }),
  }),
})

router.get('/stats', async (_req, res, next) => {
  try {
    res.json(await getCommunityStats())
  } catch (err) {
    next(err)
  }
})

router.get('/blood-groups', async (_req, res, next) => {
  try {
    res.json(await getBloodGroupStats())
  } catch (err) {
    next(err)
  }
})

router.get('/donors', async (req, res, next) => {
  try {
    const bloodGroupRaw = String(req.query.bloodGroup ?? 'all')
    const availabilityRaw = String(req.query.availability ?? 'all')
    const sortByRaw = String(req.query.sortBy ?? 'availability')
    const location = String(req.query.location ?? '')
    const page = Number(req.query.page ?? 1)
    const limit = Number(req.query.limit ?? 6)

    const bloodGroup =
      bloodGroupRaw === 'all' || isValidBloodGroup(bloodGroupRaw)
        ? bloodGroupRaw
        : 'all'

    const availability =
      availabilityRaw === 'available' || availabilityRaw === 'all'
        ? availabilityRaw
        : 'all'

    const sortBy =
      sortByRaw === 'availability' ||
      sortByRaw === 'location' ||
      sortByRaw === 'name'
        ? sortByRaw
        : 'availability'

    const result = await filterDonors({
      bloodGroup: bloodGroup as 'all' | BloodGroup,
      location,
      availability,
      sortBy,
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 6,
    })

    res.json(result)
  } catch (err) {
    next(err)
  }
})

router.get('/donors/:id', async (req, res, next) => {
  try {
    const donor = await getDonorById(req.params.id)
    if (!donor) {
      return res.status(404).json({ message: 'Donor not found' })
    }
    res.json(donor)
  } catch (err) {
    next(err)
  }
})

router.post('/donors', validateBody(registerSchema), async (req, res, next) => {
  try {
    const age = calcAgeFromDob(req.body.dateOfBirth)
    if (age === undefined || age < 18 || age > 65) {
      return res.status(400).json({
        message: 'Donors should typically be between 18 and 65 years',
      })
    }

    const donor = await createDonor(req.body)
    res.status(201).json({
      message: 'Donor registered successfully',
      donor,
    })
  } catch (err) {
    if (err instanceof DuplicateDonorError) {
      return res.status(409).json({ message: err.message })
    }
    next(err)
  }
})

export default router
