'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FilterProps {
  categories: any[]
  brands: any[]
}

export default function ProductFilters({ categories, brands }: FilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [expandedFilters, setExpandedFilters] = useState<string[]>(['category', 'price'])

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.set('page', '1')
    router.push(`/products?${params.toString()}`)
  }

  const toggleFilter = (filter: string) => {
    setExpandedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  return (
    <div className="w-full md:w-64 space-y-6">
      {/* Category Filter */}
      <div className="border-b border-stone-200 pb-4">
        <button
          onClick={() => toggleFilter('category')}
          className="flex items-center justify-between w-full font-semibold text-stone-900 mb-3"
        >
          Category
          <ChevronDown
            size={18}
            className={`transition-transform ${
              expandedFilters.includes('category') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedFilters.includes('category') && (
          <div className="space-y-2">
            {categories.map(cat => (
              <label key={cat._id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={searchParams.get('category') === cat._id}
                  onChange={(e) =>
                    handleFilterChange('category', e.target.checked ? cat._id : '')
                  }
                  className="rounded border-stone-300"
                />
                <span className="text-sm text-stone-700">{cat.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="border-b border-stone-200 pb-4">
        <button
          onClick={() => toggleFilter('brand')}
          className="flex items-center justify-between w-full font-semibold text-stone-900 mb-3"
        >
          Brand
          <ChevronDown
            size={18}
            className={`transition-transform ${
              expandedFilters.includes('brand') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedFilters.includes('brand') && (
          <div className="space-y-2">
            {brands.map(brand => (
              <label key={brand._id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={searchParams.get('brand') === brand._id}
                  onChange={(e) =>
                    handleFilterChange('brand', e.target.checked ? brand._id : '')
                  }
                  className="rounded border-stone-300"
                />
                <span className="text-sm text-stone-700">{brand.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Condition Filter */}
      <div>
        <button
          onClick={() => toggleFilter('condition')}
          className="flex items-center justify-between w-full font-semibold text-stone-900 mb-3"
        >
          Condition
          <ChevronDown
            size={18}
            className={`transition-transform ${
              expandedFilters.includes('condition') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedFilters.includes('condition') && (
          <div className="space-y-2">
            {['new', 'like-new', 'good', 'fair'].map(cond => (
              <label key={cond} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  checked={searchParams.get('condition') === cond}
                  onChange={(e) =>
                    handleFilterChange('condition', e.target.checked ? cond : '')
                  }
                  className="rounded-full border-stone-300"
                />
                <span className="text-sm text-stone-700 capitalize">{cond}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
