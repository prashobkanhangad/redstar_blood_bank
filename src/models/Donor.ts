import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose'
import { BLOOD_GROUPS } from '@/types/donor'

const donorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    bloodGroup: {
      type: String,
      required: true,
      enum: BLOOD_GROUPS,
      index: true,
    },
    location: { type: String, required: true, trim: true, index: true },
    area: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, unique: true },
    lastDonation: { type: String, default: null },
    available: { type: Boolean, default: true, index: true },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    },
    age: { type: Number },
    notes: { type: String, trim: true },
    dateOfBirth: { type: String },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(_doc, ret: Record<string, unknown>) {
        const id = String(ret._id)
        delete ret._id
        delete ret.__v
        delete ret.dateOfBirth
        delete ret.createdAt
        delete ret.updatedAt
        ret.id = id
        return ret
      },
    },
  }
)

donorSchema.index({ name: 1 })
donorSchema.index({ location: 'text', area: 'text', name: 'text' })

export type DonorDocument = InferSchemaType<typeof donorSchema> & {
  _id: Schema.Types.ObjectId
}

export const DonorModel =
  (models.Donor as Model<DonorDocument>) ||
  model<DonorDocument>('Donor', donorSchema)
