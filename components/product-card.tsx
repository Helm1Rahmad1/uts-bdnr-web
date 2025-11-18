'use client'

import { IProduct } from '@/models/Product'
import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  product: IProduct
}

const conditionColors: Record<string, string> = {
  new: 'bg-emerald-100 text-emerald-800',
  'like-new': 'bg-blue-100 text-blue-800',
  good: 'bg-amber-100 text-amber-800',
  fair: 'bg-orange-100 text-orange-800',
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group h-full flex flex-col bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
        {/* Image Container */}
        <div className="relative w-full h-64 bg-stone-100 overflow-hidden">
          {product.images && product.images[0] ? (
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400">
              No image
            </div>
          )}
          
          {/* Condition Badge */}
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${conditionColors[product.condition]}`}>
            {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsWishlisted(!isWishlisted)
            }}
            className="absolute top-3 right-3 p-2 bg-white rounded-full hover:bg-stone-100 transition-colors"
          >
            <Heart
              size={18}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-400'}
            />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col gap-2">
          <h3 className="font-semibold text-stone-900 line-clamp-2 text-sm">
            {product.name}
          </h3>
          
          {/* Rating */}
          {product.ratingCount > 0 && (
            <div className="flex items-center gap-1 text-xs">
              <div className="flex text-amber-400">
                {'★'.repeat(Math.round(product.avgRating))}
              </div>
              <span className="text-stone-500">({product.ratingCount})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="font-bold text-lg text-emerald-700">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-stone-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
