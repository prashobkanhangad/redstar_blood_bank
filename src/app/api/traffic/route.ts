import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { TrafficModel } from '@/models/Traffic'
import { trackSchema } from '@/server/validators'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    await connectDB()

    const body = await request.json().catch(() => null)
    const parsed = trackSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    await TrafficModel.create({
      ...parsed.data,
      userAgent: request.headers.get('user-agent')?.slice(0, 500),
    })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
