import { useState, useEffect } from 'react'
import { Outlet, useSearchParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../features/auth/AuthModal'
import { CartDrawer } from '../features/cart/CartDrawer'

export function AppLayout() {
  const [authOpen, setAuthOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    if (searchParams.get('authRequired') === 'true') {
      setAuthOpen(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  return (
    <>
      <Navbar onOpenAuth={() => setAuthOpen(true)} onOpenCart={() => setCartOpen(true)} />

      <main className="min-h-[calc(100vh-65px)]">
        <Outlet context={{ onAuthRequired: () => setAuthOpen(true) }} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-gray-400 mt-8">
        © {new Date().getFullYear()} DR4W Commerce. Built with Java 21 + React.
      </footer>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
