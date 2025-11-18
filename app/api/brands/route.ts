import { connectDB } from '@/lib/db'
import Brand from '@/models/Brand'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await connectDB()
    const brands = await Brand.find().sort({ name: 1 })
    return NextResponse.json(brands)
  } catch (error) {
    console.error('Error fetching brands:', error)
    return NextResponse.json({ error: 'Failed to fetch brands' }, { status: 500 })
  }
}
