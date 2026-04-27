import { X, Trash2, ShoppingBag } from 'lucide-react'
import { useQuery, useMutation, useQueryClient, useQueries } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { getCart, removeFromCart } from '../../api/cart'
import { getProduct } from '../../api/products'
import { useAuthStore } from '../../stores/authStore'
import { Button } from '../../components/ui/Button'
import { Spinner } from '../../components/ui/Spinner'
import { formatCurrency } from '../../lib/formatters'
import type { CartItem, Product } from '../../types/api'

const PLACEHOLDER = 'https://placehold.co/80x80/e2e8f0/94a3b8?text=?'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

function EnrichedCartItem({
  item,
  product,
  onRemove,
  loading,
}: {
  item: CartItem
  product: Product | undefined
  onRemove: () => void
  loading: boolean
}) {
  return (
    <li className="flex gap-3 py-3">
      <img
        src={product?.imageUrl1 ?? PLACEHOLDER}
        alt={product?.name ?? 'Product'}
        className="h-16 w-16 rounded-lg object-cover bg-slate-50 shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER }}
      />
      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{product?.name ?? '...'}</p>
        <p className="text-xs text-gray-500">{product?.brand ?? ''}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm font-semibold text-gray-900">
            {formatCurrency(item.subtotal)}
          </span>
          <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
        </div>
      </div>
      <button
        onClick={onRemove}
        disabled={loading}
        className="shrink-0 self-start rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors disabled:opacity-50"
        aria-label="Remove item"
      >
        {loading ? <Spinner size="sm" /> : <Trash2 size={15} />}
      </button>
    </li>
  )
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const auth = useAuthStore((s) => s.auth)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: cart, isLoading: cartLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
    enabled: !!auth && open,
  })

  const productQueries = useQueries({
    queries: (cart?.items ?? []).map((item) => ({
      queryKey: ['product', item.productId],
      queryFn: () => getProduct(item.productId),
      staleTime: Infinity,
    })),
  })

  const removeMutation = useMutation({
    mutationFn: (productId: string) => removeFromCart(productId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
  })

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  const isEmpty = !cart || cart.items.length === 0

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Cart {cart && cart.totalItems > 0 && (
                <span className="ml-1 text-sm font-normal text-gray-500">({cart.totalItems} items)</span>
              )}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-slate-100 hover:text-gray-600"
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5">
          {cartLoading && (
            <div className="flex items-center justify-center py-16">
              <Spinner size="lg" />
            </div>
          )}

          {!cartLoading && isEmpty && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag size={48} className="text-slate-200 mb-4" />
              <p className="font-medium text-gray-700">Your cart is empty</p>
              <p className="mt-1 text-sm text-gray-400">Browse products and add items to get started</p>
              <button onClick={onClose} className="mt-4 text-sm text-indigo-600 hover:underline">
                Continue shopping
              </button>
            </div>
          )}

          {!cartLoading && !isEmpty && (
            <ul className="divide-y divide-gray-50">
              {cart!.items.map((item, idx) => (
                <EnrichedCartItem
                  key={item.productId}
                  item={item}
                  product={productQueries[idx]?.data}
                  onRemove={() => removeMutation.mutate(item.productId)}
                  loading={removeMutation.isPending && removeMutation.variables === item.productId}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!isEmpty && (
          <div className="border-t border-gray-100 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold text-gray-900">{formatCurrency(cart!.total)}</span>
            </div>
            <p className="text-xs text-gray-400">Taxes and shipping calculated at checkout</p>
            <Button onClick={handleCheckout} className="w-full" size="lg">
              Proceed to Checkout
            </Button>
          </div>
        )}
      </aside>
    </>
  )
}
