import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await connectDB()

    const featured = await Product.find({
      featured: true,
      isActive: true,
    })
      .populate('category')
      .populate('brand')
      .limit(8)

    return NextResponse.json(featured)
  } catch (error) {
    console.error('Error fetching featured products:', error)
    return NextResponse.json({ error: 'Failed to fetch featured products' }, { status: 500 })
  }
}
