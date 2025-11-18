import { connectDB } from '@/lib/db'
import Review from '@/models/Review'
import Product from '@/models/Product'
import { getServerSession } from 'next-auth/next'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    const { productId, rating, comment } = await req.json()

    const review = await Review.create({
      user: (session.user as any).id,
      product: productId,
      rating,
      comment,
    })

    // Update product average rating
    const reviews = await Review.find({ product: productId })
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    const ratingCount = reviews.length

    await Product.findByIdAndUpdate(productId, {
      avgRating,
      ratingCount,
    })

    return NextResponse.json(review, { status: 201 })
  } catch (error) {
    console.error('Error creating review:', error)
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 })
  }
}
