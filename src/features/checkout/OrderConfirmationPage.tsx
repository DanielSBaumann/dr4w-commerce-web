import { useParams, Link } from 'react-router-dom'
import { useQuery, useQueries } from '@tanstack/react-query'
import { CheckCircle2 } from 'lucide-react'
import { getOrder } from '../../api/orders'
import { getProduct } from '../../api/products'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import { formatCurrency, formatDate } from '../../lib/formatters'

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
  PAID:      'success',
  PENDING:   'warning',
  SHIPPED:   'info',
  DELIVERED: 'success',
  CANCELLED: 'default',
}

const PLACEHOLDER = 'https://placehold.co/56x56/e2e8f0/94a3b8?text=?'

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>()

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrder(orderId!),
    enabled: !!orderId,
  })

  const productQueries = useQueries({
    queries: (order?.items ?? []).map((item) => ({
      queryKey: ['product', item.productId],
      queryFn: () => getProduct(item.productId),
      staleTime: Infinity,
    })),
  })

  if (isLoading) return <PageSpinner />

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-gray-500">Order not found.</p>
        <Link to="/" className="mt-3 inline-block text-indigo-600 hover:underline text-sm">Back to shop</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* Success header */}
      <div className="text-center mb-8">
        <CheckCircle2 size={64} className="mx-auto text-emerald-500 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900">Order Placed!</h1>
        <p className="mt-2 text-gray-500">Thank you for your purchase. Your order has been confirmed.</p>
      </div>

      {/* Order card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {/* Meta */}
        <div className="border-b border-slate-100 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Order ID</p>
              <p className="text-sm font-mono text-gray-700">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-0.5">Date</p>
              <p className="text-sm text-gray-700">{formatDate(order.createdAt)}</p>
            </div>
            <Badge variant={STATUS_VARIANT[order.status] ?? 'default'}>
              {order.status}
            </Badge>
          </div>
        </div>

        {/* Items */}
        <ul className="divide-y divide-gray-50 px-6">
          {order.items.map((item, idx) => {
            const product = productQueries[idx]?.data
            return (
              <li key={item.productId} className="flex items-center gap-4 py-4">
                <img
                  src={product?.imageUrl1 ?? PLACEHOLDER}
                  alt={product?.name ?? 'Product'}
                  className="h-14 w-14 rounded-lg object-cover bg-slate-50 shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{product?.name ?? item.productId}</p>
                  <p className="text-sm text-gray-500">Qty: {item.quantity} × {formatCurrency(item.unitPrice)}</p>
                </div>
                <span className="font-semibold text-gray-900 shrink-0">{formatCurrency(item.totalPrice)}</span>
              </li>
            )
          })}
        </ul>

        {/* Total */}
        <div className="border-t border-slate-100 px-6 py-4">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/orders" className="flex-1">
          <Button variant="secondary" className="w-full">View My Orders</Button>
        </Link>
        <Link to="/" className="flex-1">
          <Button className="w-full">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  )
}
