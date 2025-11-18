import { Suspense } from 'react'
import ProductFilters from '@/components/product-filters'
import ProductCard from '@/components/product-card'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import Category from '@/models/Category'
import Brand from '@/models/Brand'

async function getProducts(searchParams: any) {
  await connectDB()

  const page = parseInt(searchParams.page) || 1
  const limit = 12
  const skip = (page - 1) * limit

  const filters: any = { isActive: true }
  if (searchParams.search) filters.$text = { $search: searchParams.search }
  if (searchParams.category) filters.category = searchParams.category
  if (searchParams.brand) filters.brand = searchParams.brand
  if (searchParams.condition) filters.condition = searchParams.condition

  if (searchParams.minPrice || searchParams.maxPrice) {
    filters.price = {}
    if (searchParams.minPrice) filters.price.$gte = parseFloat(searchParams.minPrice)
    if (searchParams.maxPrice) filters.price.$lte = parseFloat(searchParams.maxPrice)
  }

  const [products, total] = await Promise.all([
    Product.find(filters)
      .populate('category')
      .populate('brand')
      .sort('-createdAt')
      .skip(skip)
      .limit(limit),
    Product.countDocuments(filters),
  ])

  return { products, total, pages: Math.ceil(total / limit) }
}

async function getFilters() {
  await connectDB()
  const [categories, brands] = await Promise.all([
    Category.find().sort({ name: 1 }),
    Brand.find().sort({ name: 1 }),
  ])
  return { categories, brands }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const { products, total, pages } = await getProducts(params)
  const { categories, brands } = await getFilters()

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-stone-900 mb-8">Shop All</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <ProductFilters categories={categories} brands={brands} />

          {/* Products Grid */}
          <div className="flex-1">
            {products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {products.map((product: any) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="flex items-center justify-center gap-2">
                    {Array.from({ length: pages }, (_, i) => i + 1).map(page => (
                      <a
                        key={page}
                        href={`/products?page=${page}`}
                        className={`px-4 py-2 rounded transition-colors ${
                          parseInt(params.page as string) === page
                            ? 'bg-emerald-700 text-white'
                            : 'bg-white text-stone-900 hover:bg-stone-100'
                        }`}
                      >
                        {page}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-stone-500 text-lg">No products found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
