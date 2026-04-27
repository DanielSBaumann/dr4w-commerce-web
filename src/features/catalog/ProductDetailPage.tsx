import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ChevronLeft, ShoppingCart, Package, Star } from 'lucide-react'
import { getProduct } from '../../api/products'
import { addToCart } from '../../api/cart'
import { useAuthStore } from '../../stores/authStore'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import { formatCurrency, CATEGORY_LABELS } from '../../lib/formatters'

const PLACEHOLDER = 'https://placehold.co/600x600/e2e8f0/94a3b8?text=No+Image'

interface Props {
  onAuthRequired: () => void
}

export function ProductDetailPage({ onAuthRequired }: Props) {
  const { id } = useParams<{ id: string }>()
  const auth = useAuthStore((s) => s.auth)
  const queryClient = useQueryClient()

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id!),
    enabled: !!id,
  })

  const mutation = useMutation({
    mutationFn: () => addToCart(id!, 1),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
  })

  if (isLoading) return <PageSpinner />

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-gray-500">Product not found.</p>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">← Back to shop</Link>
      </div>
    )
  }

  const images = [product.imageUrl1, product.imageUrl2, product.imageUrl3, product.imageUrl4]
    .filter(Boolean) as string[]
  const mainImage = images[0] ?? PLACEHOLDER

  const handleAddToCart = () => {
    if (!auth) { onAuthRequired(); return }
    mutation.mutate()
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900">
        <ChevronLeft size={16} />
        Back to catalog
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-2xl bg-slate-50 aspect-square">
          <img
            src={mainImage}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER }}
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info">{product.brand}</Badge>
            <Badge variant="default">{CATEGORY_LABELS[product.category]}</Badge>
            {product.discountPercentage > 0 && (
              <Badge variant="discount">-{product.discountPercentage}% OFF</Badge>
            )}
            {product.stockQuantity === 0 && (
              <Badge variant="warning">Out of Stock</Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-gray-900">
              {formatCurrency(product.finalPrice)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-lg text-gray-400 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Stock info */}
          <div className="flex items-center gap-2 text-sm">
            <Package size={16} className="text-emerald-600" />
            {product.stockQuantity > 0 ? (
              <span className="text-emerald-700">
                {product.stockQuantity} units available
              </span>
            ) : (
              <span className="text-gray-400">Currently out of stock</span>
            )}
          </div>

          {/* Sold count */}
          {product.soldQuantity > 0 && (
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              {product.soldQuantity} sold
            </div>
          )}

          {/* CTA */}
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="flex-1"
              loading={mutation.isPending}
              disabled={product.stockQuantity === 0}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              {mutation.isSuccess ? 'Added!' : 'Add to Cart'}
            </Button>
          </div>

          {mutation.isSuccess && (
            <p className="text-sm text-emerald-600 text-center">
              Item added to your cart successfully.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
