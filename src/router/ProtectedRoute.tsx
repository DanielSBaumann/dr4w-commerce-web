import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'

export function ProtectedRoute() {
  const auth = useAuthStore((s) => s.auth)
  return auth ? <Outlet /> : <Navigate to="/?authRequired=true" replace />
}
