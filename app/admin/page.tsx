'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import AdminNav from '@/components/admin-nav'
import { BarChart3, Package, ShoppingCart, Users } from 'lucide-react'

export default function AdminDashboard() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session && (session.user as any)?.role !== 'admin') {
      redirect('/products')
    }

    const fetchStats = async () => {
      try {
        const res = await fetch('/api/admin/dashboard')
        const data = await res.json()
        setStats(data)
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    if (session) fetchStats()
  }, [session])

  if (loading || !stats) {
    return (
      <div className="flex">
        <AdminNav />
        <div className="flex-1 flex items-center justify-center bg-stone-50">
          <div className="text-stone-600">Loading...</div>
        </div>
      </div>
    )
  }

  const statCards = [
    { label: 'Total Products', value: stats.stats.totalProducts, icon: Package, color: 'bg-blue-100 text-blue-700' },
    { label: 'Total Orders', value: stats.stats.totalOrders, icon: ShoppingCart, color: 'bg-purple-100 text-purple-700' },
    { label: 'Total Users', value: stats.stats.totalUsers, icon: Users, color: 'bg-amber-100 text-amber-700' },
    { label: 'Total Revenue', value: `$${stats.stats.totalRevenue.toFixed(2)}`, icon: BarChart3, color: 'bg-emerald-100 text-emerald-700' },
  ]

  return (
    <div className="flex min-h-screen bg-stone-50">
      <AdminNav />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.label} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-stone-600 text-sm">{card.label}</p>
                    <p className="text-3xl font-bold text-stone-900 mt-2">{card.value}</p>
                  </div>
                  <div className={`p-4 rounded-lg ${card.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-stone-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-stone-200">
                <tr className="text-left text-sm text-stone-600">
                  <th className="pb-3">Order Number</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order: any) => (
                  <tr key={order._id} className="border-b border-stone-100 hover:bg-stone-50">
                    <td className="py-4 text-stone-900 font-medium">{order.orderNumber}</td>
                    <td className="py-4 text-stone-900">{order.user?.name}</td>
                    <td className="py-4 text-stone-900">${order.total.toFixed(2)}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'DELIVERED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.status === 'SHIPPED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
