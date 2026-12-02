import { NextResponse } from 'next/server'
import { calcAgeFromDob } from '@/lib/age'
import { connectDB } from '@/lib/db'
import {
  createDonor,
  DuplicateDonorError,
  filterDonors,
  isValidBloodGroup,
} from '@/server/donorService'
import { registerSchema } from '@/server/validators'
import type { BloodGroup } from '@/types/donor'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const bloodGroupRaw = String(searchParams.get('bloodGroup') ?? 'all')
    const availabilityRaw = String(searchParams.get('availability') ?? 'all')
    const sortByRaw = String(searchParams.get('sortBy') ?? 'availability')
    const location = String(searchParams.get('location') ?? '')
    const page = Number(searchParams.get('page') ?? 1)
    const limit = Number(searchParams.get('limit') ?? 6)

    const bloodGroup =
      bloodGroupRaw === 'all' || isValidBloodGroup(bloodGroupRaw)
        ? bloodGroupRaw
        : 'all'

    const availability =
      availabilityRaw === 'available' || availabilityRaw === 'all'
        ? availabilityRaw
        : 'all'

    const sortBy =
      sortByRaw === 'availability' ||
      sortByRaw === 'location' ||
      sortByRaw === 'name'
        ? sortByRaw
        : 'availability'

    const result = await filterDonors({
      bloodGroup: bloodGroup as 'all' | BloodGroup,
      location,
      availability,
      sortBy,
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 6,
    })

    return NextResponse.json(result)
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    await connectDB()

    const body = await request.json().catch(() => null)
    const parsed = registerSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const age = calcAgeFromDob(parsed.data.dateOfBirth)
    if (age === undefined || age < 18 || age > 65) {
      return NextResponse.json(
        { message: 'Donors should typically be between 18 and 65 years' },
        { status: 400 }
      )
    }

    const donor = await createDonor(parsed.data)
    return NextResponse.json(
      {
        message: 'Donor registered successfully',
        donor,
      },
      { status: 201 }
    )
  } catch (err) {
    if (err instanceof DuplicateDonorError) {
      return NextResponse.json({ message: err.message }, { status: 409 })
    }
    console.error(err)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
