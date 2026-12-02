import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnvConfig } from '@next/env'
import mongoose from 'mongoose'
import { connectDB } from '../src/lib/db'
import { DonorModel } from '../src/models/Donor'
import type { Donor } from '../src/types/donor'

loadEnvConfig(process.cwd())

const __dirname = dirname(fileURLToPath(import.meta.url))

async function seed() {
  await connectDB()

  const count = await DonorModel.countDocuments()
  if (count > 0) {
    console.log(`Skip seed: ${count} donors already in database`)
    await mongoose.disconnect()
    return
  }

  const raw = readFileSync(join(__dirname, 'donors.seed.json'), 'utf-8')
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
