import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { getCommunityStats } from '@/server/donorService'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    await connectDB()
    return NextResponse.json(await getCommunityStats())
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
