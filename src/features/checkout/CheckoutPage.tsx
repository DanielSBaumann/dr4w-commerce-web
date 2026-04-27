import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient, useQueries } from '@tanstack/react-query'
import { Lock, AlertTriangle } from 'lucide-react'
import { getCart } from '../../api/cart'
import { placeOrder } from '../../api/orders'
import { getProduct } from '../../api/products'
import { Button } from '../../components/ui/Button'
import { formatCurrency } from '../../lib/formatters'

const PAYMENT_METHODS = [
  { value: 'CREDIT_CARD', label: 'Credit Card' },
  { value: 'DEBIT_CARD',  label: 'Debit Card' },
  { value: 'PIX',         label: 'PIX' },
]

const PLACEHOLDER = 'https://placehold.co/48x48/e2e8f0/94a3b8?text=?'

export function CheckoutPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [paymentMethod, setPaymentMethod] = useState('CREDIT_CARD')

  const { data: cart, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
  })

  const productQueries = useQueries({
    queries: (cart?.items ?? []).map((item) => ({
      queryKey: ['product', item.productId],
      queryFn: () => getProduct(item.productId),
      staleTime: Infinity,
    })),
  })

  const mutation = useMutation({
    mutationFn: () => placeOrder(paymentMethod),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
      navigate(`/checkout/confirmation/${order.id}`)
    },
  })

  if (isLoading) return null

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-gray-500">Your cart is empty.</p>
        <button onClick={() => navigate('/')} className="mt-3 text-indigo-600 hover:underline text-sm">
          Back to shop
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Checkout</h1>

      {/* Sandbox banner */}
      <div className="mb-6 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <AlertTriangle size={16} className="shrink-0 text-amber-500" />
        <span><strong>Sandbox mode</strong> — No real payment is processed. All orders are automatically approved.</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Payment form — 3 cols */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Payment Method</h2>

            <div className="flex flex-col gap-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 transition-colors ${
                    paymentMethod === method.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={() => setPaymentMethod(method.value)}
                    className="accent-indigo-600"
                  />
                  <span className="font-medium text-gray-800">{method.label}</span>
                </label>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-gray-400">
              <Lock size={12} />
              Your payment information is secure and encrypted.
            </div>
          </div>
        </div>

        {/* Order summary — 2 cols */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Order Summary</h2>

            <ul className="divide-y divide-gray-50">
              {cart.items.map((item, idx) => {
                const product = productQueries[idx]?.data
                return (
                  <li key={item.productId} className="flex items-center gap-3 py-3">
                    <img
                      src={product?.imageUrl1 ?? PLACEHOLDER}
                      alt={product?.name ?? 'Product'}
                      className="h-12 w-12 rounded-lg object-cover bg-slate-50 shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{product?.name ?? '...'}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 shrink-0">
                      {formatCurrency(item.subtotal)}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatCurrency(cart.total)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="text-emerald-600">Free</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>{formatCurrency(cart.total)}</span>
              </div>
            </div>

            {mutation.isError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                Failed to place order. Please try again.
              </p>
            )}

            <Button
              className="mt-4 w-full"
              size="lg"
              loading={mutation.isPending}
              onClick={() => mutation.mutate()}
            >
              <Lock size={16} />
              Place Order · {formatCurrency(cart.total)}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
