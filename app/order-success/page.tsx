'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('orderNumber') || ''

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg p-8 text-center">
        <CheckCircle size={64} className="mx-auto mb-4 text-emerald-700" />
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Order Confirmed</h1>
        <p className="text-stone-600 mb-6">
          Thank you for your purchase! Your order has been successfully placed.
        </p>
        {orderNumber && (
          <div className="bg-stone-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-stone-600">Order Number</p>
            <p className="text-lg font-mono font-bold text-stone-900">{orderNumber}</p>
          </div>
        )}
        <p className="text-stone-600 text-sm mb-6">
          You will receive a confirmation email with your order details and tracking information.
        </p>
        <div className="space-y-3">
          <Link
            href="/dashboard/orders"
            className="block px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 font-semibold"
          >
            View Your Orders
          </Link>
          <Link
            href="/products"
            className="block px-6 py-3 border border-stone-300 text-stone-900 rounded-lg hover:bg-stone-50"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense>
      <OrderSuccessContent />
    </Suspense>
  )
}
