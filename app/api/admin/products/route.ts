import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import { getServerSession } from 'next-auth/next'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession()
    if ((session?.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()

    const page = parseInt(req.nextUrl.searchParams.get('page') || '1')
    const limit = 10
    const skip = (page - 1) * limit
    const search = req.nextUrl.searchParams.get('search')

    const filters: any = {}
    if (search) {
      filters.$text = { $search: search }
    }

    const [products, total] = await Promise.all([
      Product.find(filters)
        .populate('category')
        .populate('brand')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filters),
    ])

    return NextResponse.json({
      products,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
