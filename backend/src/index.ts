import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { connectDB } from './config/db.js'
import donorsRouter from './routes/donors.js'
import trafficRouter from './routes/traffic.js'

const app = express()
const PORT = Number(process.env.PORT ?? 4000)

const defaultOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
]
const envOrigins = (process.env.FRONTEND_ORIGIN ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: [...defaultOrigins, ...envOrigins],
  })
)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Red Star Blood Bank API',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api', donorsRouter)
app.use('/api', trafficRouter)

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ message: 'Internal server error' })
})

async function start() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not set in backend/.env')
  }

  await connectDB(uri)

  app.listen(PORT, () => {
    console.log(`Red Star API running on http://localhost:${PORT}`)
  })
}

start().catch((err) => {
  console.error('Failed to start API:', err)
  process.exit(1)
})
