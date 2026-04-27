import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ClipboardList, ChevronRight } from 'lucide-react'
import { listOrders } from '../../api/orders'
import { Badge } from '../../components/ui/Badge'
import { PageSpinner } from '../../components/ui/Spinner'
import { formatCurrency, formatDate } from '../../lib/formatters'

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
  PAID:      'success',
  PENDING:   'warning',
  SHIPPED:   'info',
  DELIVERED: 'success',
  CANCELLED: 'default',
}

export function OrdersPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['orders'],
    queryFn: () => listOrders(0),
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">My Orders</h1>

      {isLoading && <PageSpinner />}

      {isError && (
        <p className="text-gray-500">Failed to load orders.</p>
      )}

      {data && data.content.length === 0 && (
        <div className="flex flex-col items-center py-20 text-center">
          <ClipboardList size={48} className="text-slate-200 mb-4" />
          <p className="font-medium text-gray-700">No orders yet</p>
          <Link to="/" className="mt-3 text-sm text-indigo-600 hover:underline">Start shopping</Link>
        </div>
      )}

      {data && data.content.length > 0 && (
        <ul className="space-y-3">
          {data.content.map((order) => (
            <li key={order.id}>
              <Link
                to={`/checkout/confirmation/${order.id}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 hover:shadow-sm transition-shadow group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={STATUS_VARIANT[order.status] ?? 'default'}>
                      {order.status}
                    </Badge>
                    <span className="text-xs text-gray-400">{formatDate(order.createdAt)}</span>
                  </div>
                  <p className="font-mono text-xs text-gray-500">{order.id}</p>
                  <p className="text-sm text-gray-600">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(order.totalAmount)}
                  </span>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
