'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useCart } from '@/lib/cart-context'
import { Menu, X, ShoppingBag, User } from 'lucide-react'

export default function Navbar() {
  const { data: session } = useSession()
  const { items } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-emerald-700">ThriftStyle</div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-stone-900 hover:text-emerald-700 transition-colors">
              Shop
            </Link>
            <Link href="/#about" className="text-stone-900 hover:text-emerald-700 transition-colors">
              About
            </Link>
            <Link href="/#contact" className="text-stone-900 hover:text-emerald-700 transition-colors">
              Contact
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link href="/cart" className="relative">
              <ShoppingBag size={24} className="text-stone-900 hover:text-emerald-700 transition-colors" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {items.length}
                </span>
              )}
            </Link>

            {/* Auth */}
            {session ? (
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-stone-100 transition-colors">
                  <User size={20} />
                </button>
                <div className="absolute right-0 w-48 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                  <Link href="/dashboard/profile" className="block px-4 py-2 hover:bg-stone-50">
                    Profile
                  </Link>
                  <Link href="/dashboard/orders" className="block px-4 py-2 hover:bg-stone-50">
                    Orders
                  </Link>
                  {(session.user as any)?.role === 'admin' && (
                    <Link href="/admin" className="block px-4 py-2 hover:bg-stone-50">
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left px-4 py-2 hover:bg-stone-50 text-red-600"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link href="/login" className="px-4 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors">
                Sign In
              </Link>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4">
            <Link href="/products" className="block px-4 py-2 rounded-lg hover:bg-stone-100">
              Shop
            </Link>
            <Link href="/#about" className="block px-4 py-2 rounded-lg hover:bg-stone-100">
              About
            </Link>
            <Link href="/#contact" className="block px-4 py-2 rounded-lg hover:bg-stone-100">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
