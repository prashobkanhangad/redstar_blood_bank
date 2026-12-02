import { Router } from 'express'
import { z } from 'zod'
import { validateBody } from '../middleware/validate.js'
import { TRAFFIC_TYPES, TrafficModel } from '../models/Traffic.js'

const router = Router()

const trackSchema = z.object({
  type: z.enum(TRAFFIC_TYPES),
  path: z.string().trim().max(500).optional(),
  donorId: z.string().trim().max(64).optional(),
  donorName: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(20).optional(),
  source: z.string().trim().max(64).optional(),
  referrer: z.string().trim().max(500).optional(),
})

router.post('/traffic', validateBody(trackSchema), async (req, res, next) => {
  try {
    await TrafficModel.create({
      ...req.body,
      userAgent: req.get('user-agent')?.slice(0, 500),
    })

    res.status(201).json({ ok: true })
  } catch (err) {
    next(err)
  }
})

export default router
