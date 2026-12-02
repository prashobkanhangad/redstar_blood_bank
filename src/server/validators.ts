import { z } from 'zod'
import { BLOOD_GROUPS } from '@/types/donor'
import { TRAFFIC_TYPES } from '@/models/Traffic'

export const registerSchema = z.object({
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

export const trackSchema = z.object({
  type: z.enum(TRAFFIC_TYPES),
  path: z.string().trim().max(500).optional(),
  donorId: z.string().trim().max(64).optional(),
  donorName: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(20).optional(),
  source: z.string().trim().max(64).optional(),
  referrer: z.string().trim().max(500).optional(),
})
