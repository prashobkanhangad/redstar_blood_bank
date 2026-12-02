import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { connectDB } from '@/lib/db'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    await connectDB()
    const state = mongoose.connection.readyState
    if (state !== 1) {
      return NextResponse.json(
        {
          status: 'degraded',
          service: 'Red Star Blood Bank API',
          database: 'disconnected',
          timestamp: new Date().toISOString(),
        },
        { status: 503 }
      )
    }

    return NextResponse.json({
      status: 'ok',
      service: 'Red Star Blood Bank API',
      database: 'connected',
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      {
        status: 'error',
        service: 'Red Star Blood Bank API',
        database: 'unavailable',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    )
  }
}
