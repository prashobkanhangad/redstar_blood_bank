import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import { DonorModel } from './models/Donor.js'
import type { Donor } from './types/donor.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function seed() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not set')
  }

  await connectDB(uri)

  const count = await DonorModel.countDocuments()
  if (count > 0) {
    console.log(`Skip seed: ${count} donors already in database`)
    await mongoose.disconnect()
    return
  }

  const raw = readFileSync(join(__dirname, 'data/donors.json'), 'utf-8')
  const donors = JSON.parse(raw) as Array<Omit<Donor, 'id'> & { id?: string }>

  const docs = donors.map(({ id: _id, ...rest }) => rest)
  const result = await DonorModel.insertMany(docs)

  console.log(`Seeded ${result.length} donors`)
  await mongoose.disconnect()
}

seed().catch(async (err) => {
  console.error('Seed failed:', err)
  await mongoose.disconnect().catch(() => undefined)
  process.exit(1)
})
