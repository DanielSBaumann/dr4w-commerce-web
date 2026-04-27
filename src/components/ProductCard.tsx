import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addToCart } from '../api/cart'
import { useAuthStore } from '../stores/authStore'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { formatCurrency } from '../lib/formatters'
import type { Product } from '../types/api'

const PLACEHOLDER = 'https://placehold.co/600x600/e2e8f0/94a3b8?text=No+Image'

interface ProductCardProps {
  product: Product
  onAuthRequired: () => void
}

export function ProductCard({ product, onAuthRequired }: ProductCardProps) {
  const auth = useAuthStore((s) => s.auth)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: () => addToCart(product.id, 1),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
  })

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!auth) { onAuthRequired(); return }
    mutation.mutate()
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.imageUrl1 ?? PLACEHOLDER}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER }}
        />
        {product.discountPercentage > 0 && (
          <span className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
            -{product.discountPercentage}%
          </span>
        )}
        {product.stockQuantity === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Badge variant="info" className="shrink-0">{product.brand}</Badge>
        </div>

        <p className="line-clamp-2 text-sm font-medium text-gray-900 leading-snug">
          {product.name}
        </p>

        <div className="mt-auto flex flex-col gap-0.5">
          {product.discountPercentage > 0 && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.price)}
            </span>
          )}
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(product.finalPrice)}
          </span>
        </div>

        <Button
          size="sm"
          className="mt-2 w-full"
          loading={mutation.isPending}
          disabled={product.stockQuantity === 0}
          onClick={handleAddToCart}
        >
          <ShoppingCart size={14} />
          Add to Cart
        </Button>
      </div>
    </Link>
  )
}
