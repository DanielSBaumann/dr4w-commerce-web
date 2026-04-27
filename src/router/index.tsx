import { createBrowserRouter } from 'react-router-dom'
import { useOutletContext } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { HomePage } from '../features/catalog/HomePage'
import { ProductDetailPage } from '../features/catalog/ProductDetailPage'
import { CheckoutPage } from '../features/checkout/CheckoutPage'
import { OrderConfirmationPage } from '../features/checkout/OrderConfirmationPage'
import { OrdersPage } from '../features/orders/OrdersPage'

interface OutletCtx {
  onAuthRequired: () => void
}

function HomePageWrapper() {
  const { onAuthRequired } = useOutletContext<OutletCtx>()
  return <HomePage onAuthRequired={onAuthRequired} />
}

function ProductDetailWrapper() {
  const { onAuthRequired } = useOutletContext<OutletCtx>()
  return <ProductDetailPage onAuthRequired={onAuthRequired} />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePageWrapper /> },
      { path: 'products/:id', element: <ProductDetailWrapper /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'checkout', element: <CheckoutPage /> },
          { path: 'checkout/confirmation/:orderId', element: <OrderConfirmationPage /> },
          { path: 'orders', element: <OrdersPage /> },
        ],
      },
    ],
  },
])
