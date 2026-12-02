import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { getDonorById } from '@/server/donorService'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await context.params
    const donor = await getDonorById(id)
    if (!donor) {
      return NextResponse.json({ message: 'Donor not found' }, { status: 404 })
    }
    return NextResponse.json(donor)
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
