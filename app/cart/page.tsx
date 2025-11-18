'use client'

import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6 text-6xl">🛒</div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Your cart is empty</h1>
          <p className="text-stone-600 mb-8">Start shopping to add items to your cart</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors"
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="bg-white rounded-lg p-4 flex gap-4">
                {/* Image */}
                <div className="w-24 h-24 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.productId}`} className="hover:text-emerald-700">
                    <h3 className="font-semibold text-stone-900 truncate">{item.name}</h3>
                  </Link>
                  <p className="text-sm text-stone-500">Size: {item.size}</p>
                  <p className="font-semibold text-emerald-700 mt-2">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity & Total */}
                <div className="flex flex-col items-end gap-4">
                  <div className="flex items-center gap-2 border border-stone-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                      className="px-3 py-1 text-stone-600 hover:bg-stone-100"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 min-w-[2rem] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                      className="px-3 py-1 text-stone-600 hover:bg-stone-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.productId, item.size)}
                    className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg p-6 h-fit sticky top-4">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 pb-4 border-b border-stone-200">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Subtotal</span>
                <span className="text-stone-900">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Shipping</span>
                <span className="text-stone-900">$10.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Tax</span>
                <span className="text-stone-900">${(total * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="font-bold text-stone-900">Total</span>
              <span className="font-bold text-lg text-emerald-700">
                ${(total + 10 + total * 0.1).toFixed(2)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="w-full block text-center px-4 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors font-semibold"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/products"
              className="w-full block text-center px-4 py-3 mt-3 border border-stone-300 text-stone-900 rounded-lg hover:bg-stone-50 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
