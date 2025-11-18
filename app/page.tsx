import Navbar from '@/components/navbar'
import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import Category from '@/models/Category'
import ProductCard from '@/components/product-card'
import { ArrowRight, Zap, Heart, Leaf } from 'lucide-react'

async function getFeaturedProducts() {
  try {
    await connectDB()
    const products = await Product.find({ featured: true, isActive: true })
      .populate('category')
      .populate('brand')
      .limit(6)
    return products
  } catch (error) {
    console.error('Error fetching featured products:', error)
    return []
  }
}

async function getCategories() {
  try {
    await connectDB()
    const categories = await Category.find().limit(5)
    return categories
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export default async function Home() {
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ])

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-50 to-stone-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-stone-900 mb-6 text-balance">
            Discover Timeless Fashion
          </h1>
          <p className="text-xl text-stone-600 mb-8 max-w-2xl mx-auto text-balance">
            Shop curated vintage and second-hand pieces. Find your unique style while supporting sustainability.
          </p>
          <Link href="/products" className="btn-primary inline-flex items-center gap-2">
            Start Shopping <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-12 text-center">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {categories.map((category: any) => (
                <Link
                  key={category._id}
                  href={`/products?category=${category._id}`}
                  className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-2">{category.icon || '👕'}</div>
                  <h3 className="font-semibold text-stone-900">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-12 text-center">
              Featured Collections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featured.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <div className="text-center">
              <Link href="/products" className="btn-secondary inline-flex items-center gap-2">
                View All Products <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-12 text-center">
            Why Choose ThriftStyle
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-lg mb-4">
                <Leaf size={32} className="text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Sustainable Fashion</h3>
              <p className="text-stone-600">Support eco-friendly fashion by shopping vintage and pre-loved pieces.</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-lg mb-4">
                <Zap size={32} className="text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Great Deals</h3>
              <p className="text-stone-600">Find unique pieces at unbeatable prices. Save up to 70% off retail.</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-lg mb-4">
                <Heart size={32} className="text-rose-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Curated Selection</h3>
              <p className="text-stone-600">Hand-picked items ensure quality and style in every collection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ThriftStyle</h3>
              <p className="text-stone-400">Sustainable fashion for everyone.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-stone-400">
                <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/products?featured=true" className="hover:text-white transition-colors">Featured</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Account</h4>
              <ul className="space-y-2 text-stone-400">
                <li><Link href="/dashboard/profile" className="hover:text-white transition-colors">Profile</Link></li>
                <li><Link href="/dashboard/orders" className="hover:text-white transition-colors">Orders</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-stone-400">
                <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-700 pt-8 text-center text-stone-400">
            <p>&copy; 2025 ThriftStyle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
