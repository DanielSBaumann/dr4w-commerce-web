import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchProducts } from '../../api/products'
import { ProductCard } from '../../components/ProductCard'
import { CategoryFilter } from '../../components/CategoryFilter'
import { PageSpinner } from '../../components/ui/Spinner'
import { Button } from '../../components/ui/Button'
import type { Category } from '../../types/api'

interface HomePageProps {
  onAuthRequired: () => void
}

export function HomePage({ onAuthRequired }: HomePageProps) {
  const [category, setCategory] = useState<Category | undefined>()
  const [page, setPage] = useState(0)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', { category, page }],
    queryFn: () => searchProducts({ category, page, size: 20 }),
  })

  const handleCategoryChange = (cat: Category | undefined) => {
    setCategory(cat)
    setPage(0)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Hero */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-12 text-white">
        <p className="text-sm font-medium uppercase tracking-widest text-indigo-200">DR4W Commerce</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">
          Discover products<br />you'll love.
        </h1>
        <p className="mt-3 text-indigo-200 max-w-md">
          Curated marketplace with thousands of products across electronics, fashion, sports and more.
        </p>
      </div>

      {/* Category filter */}
      <div className="mb-6">
        <CategoryFilter selected={category} onChange={handleCategoryChange} />
      </div>

      {/* Results header */}
      {data && (
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {data.totalElements} product{data.totalElements !== 1 ? 's' : ''}
            {category ? ` in ${category.charAt(0) + category.slice(1).toLowerCase()}` : ''}
          </p>
        </div>
      )}

      {/* Grid */}
      {isLoading && <PageSpinner />}

      {isError && (
        <div className="flex flex-col items-center py-20 text-center">
          <p className="text-gray-500">Could not load products. Is the backend running?</p>
        </div>
      )}

      {data && data.content.length === 0 && (
        <div className="flex flex-col items-center py-20 text-center">
          <p className="text-gray-500">No products found in this category.</p>
          <button onClick={() => handleCategoryChange(undefined)} className="mt-2 text-sm text-indigo-600 hover:underline">
            View all products
          </button>
        </div>
      )}

      {data && data.content.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {data.content.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAuthRequired={onAuthRequired}
              />
            ))}
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                disabled={data.first}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-500">
                Page {data.number + 1} of {data.totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={data.last}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
