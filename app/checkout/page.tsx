'use client'

import { useCart } from '@/lib/cart-context'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    paymentMethod: 'bank_transfer',
  })

  if (!session) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Sign in required</h1>
          <p className="text-stone-600 mb-6">Please sign in to proceed with checkout</p>
          <Link
            href="/login"
            className="inline-block px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Cart is empty</h1>
          <p className="text-stone-600 mb-6">Add items to your cart before checking out</p>
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const orderData = {
        items: items.map(item => ({
          ...item,
          product: item.productId,
        })),
        subtotal: total,
        shippingCost: 10,
        total: total + 10 + total * 0.1,
        paymentMethod: formData.paymentMethod,
        paymentStatus: 'UNPAID',
        status: 'PENDING',
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          province: formData.province,
          postalCode: formData.postalCode,
        },
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })

      if (!res.ok) throw new Error('Failed to create order')

      const order = await res.json()
      clearCart()
      router.push(`/order-success?orderNumber=${order.orderNumber}`)
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Failed to process order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Shipping Address</h2>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    required
                    className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Province"
                    required
                    className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    value={formData.province}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Postal Code"
                  required
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { value: 'bank_transfer', label: 'Bank Transfer' },
                  { value: 'e-wallet', label: 'E-Wallet' },
                  { value: 'credit_card', label: 'Credit Card' },
                ].map(method => (
                  <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={formData.paymentMethod === method.value}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-4 h-4"
                    />
                    <span className="text-stone-900">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:bg-stone-400 font-semibold transition-colors"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-lg p-6 h-fit sticky top-4">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm pb-3 border-b border-stone-100">
                  <div>
                    <p className="text-stone-900">{item.name}</p>
                    <p className="text-stone-500">Size: {item.size} × {item.quantity}</p>
                  </div>
                  <p className="text-stone-900 font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 pb-4 border-b border-stone-200">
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

            <div className="flex justify-between mt-4">
              <span className="font-bold text-stone-900">Total</span>
              <span className="font-bold text-lg text-emerald-700">
                ${(total + 10 + total * 0.1).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
