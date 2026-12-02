import { Schema, model, models, type Model } from 'mongoose'

export const TRAFFIC_TYPES = ['page_view', 'call', 'whatsapp'] as const

export type TrafficType = (typeof TRAFFIC_TYPES)[number]

const trafficSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: TRAFFIC_TYPES,
      index: true,
    },
    path: { type: String, trim: true },
    donorId: { type: String, trim: true, index: true },
    donorName: { type: String, trim: true },
    phone: { type: String, trim: true },
    source: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    referrer: { type: String, trim: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
)

trafficSchema.index({ createdAt: -1 })
trafficSchema.index({ type: 1, createdAt: -1 })

export const TrafficModel =
  (models.Traffic as Model<unknown>) || model('Traffic', trafficSchema)
