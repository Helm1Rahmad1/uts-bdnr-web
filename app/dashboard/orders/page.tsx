'use client'

import { useState, useEffect } from 'react'
import DashboardNav from '@/components/dashboard-nav'
import Link from 'next/link'

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PROCESSING: 'bg-blue-100 text-blue-800',
  SHIPPED: 'bg-purple-100 text-purple-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders')
        const data = await res.json()
        setOrders(data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-stone-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Dashboard</h1>

        <div className="flex flex-col md:flex-row gap-8">
          <DashboardNav />

          {/* Orders */}
          <div className="flex-1 bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">My Orders</h2>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-stone-500 mb-4">No orders yet</p>
                <Link href="/products" className="text-emerald-700 hover:underline">
                  Start shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="border border-stone-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="font-semibold text-stone-900">{order.orderNumber}</p>
                        <p className="text-sm text-stone-500">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-stone-600">Total</p>
                          <p className="font-bold text-stone-900">${order.total.toFixed(2)}</p>
                        </div>

                        <div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 text-sm text-stone-600">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
