import { ShoppingBag, User, LogOut, ClipboardList, Menu, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCart } from '../api/cart'
import { useAuthStore } from '../stores/authStore'
import { Button } from './ui/Button'

interface NavbarProps {
  onOpenAuth: () => void
  onOpenCart: () => void
}

export function Navbar({ onOpenAuth, onOpenCart }: NavbarProps) {
  const auth = useAuthStore((s) => s.auth)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const { data: cart } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
    enabled: !!auth,
    staleTime: 30_000,
  })

  const handleLogout = () => {
    clearAuth()
    navigate('/')
    setMenuOpen(false)
  }

  const cartCount = cart?.totalItems ?? 0

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-gray-900 text-xl tracking-tight">
          <span className="text-indigo-600">DR4W</span>
          <span className="font-light text-gray-500">Commerce</span>
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button
            onClick={onOpenCart}
            className="relative rounded-lg p-2 text-gray-600 hover:bg-slate-100 hover:text-gray-900 transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          {/* Auth */}
          {auth ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-slate-100 transition-colors"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <User size={14} />
                </div>
                <span className="hidden font-medium sm:inline">{auth.name.split(' ')[0]}</span>
                {menuOpen ? <X size={14} /> : <Menu size={14} />}
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-1 w-44 rounded-xl bg-white shadow-lg border border-gray-100 py-1 z-50">
                  <Link
                    to="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-slate-50"
                  >
                    <ClipboardList size={15} /> My Orders
                  </Link>
                  <hr className="my-1 border-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button size="sm" onClick={onOpenAuth}>
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
