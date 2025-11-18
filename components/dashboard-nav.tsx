'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { User, ShoppingBag, Heart, MessageSquare, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react'

const navItems = [
  { label: 'Profile', href: '/dashboard/profile', icon: User },
  { label: 'Orders', href: '/dashboard/orders', icon: ShoppingBag },
  { label: 'Wishlist', href: '/dashboard/wishlist', icon: Heart },
  { label: 'Reviews', href: '/dashboard/reviews', icon: MessageSquare },
]

export default function DashboardNav() {
  const pathname = usePathname()

  return (
    <div className="w-full md:w-64 bg-white rounded-lg">
      <nav className="space-y-0 divide-y divide-stone-200">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-4 transition-colors ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-700'
                  : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
        <button
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-4 py-4 text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </nav>
    </div>
  )
}
