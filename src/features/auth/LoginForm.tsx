import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { login } from '../../api/auth'
import { useAuthStore } from '../../stores/authStore'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import type { AxiosError } from 'axios'

interface LoginFormProps {
  onSuccess: () => void
  onSwitch: () => void
}

export function LoginForm({ onSuccess, onSwitch }: LoginFormProps) {
  const setAuth = useAuthStore((s) => s.setAuth)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [serverError, setServerError] = useState('')

  const mutation = useMutation({
    mutationFn: () => login({ email, password }),
    onSuccess: (data) => {
      setAuth(data)
      onSuccess()
    },
    onError: (err: AxiosError) => {
      const status = err.response?.status
      setServerError(status === 401 ? 'Invalid email or password.' : 'Something went wrong. Try again.')
    },
  })

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setServerError(''); mutation.mutate() }}
      className="flex flex-col gap-4"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
        <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>
      </div>

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{serverError}</p>
      )}

      <Button type="submit" loading={mutation.isPending} className="w-full" size="lg">
        Sign In
      </Button>

      <p className="text-center text-sm text-gray-500">
        Don't have an account?{' '}
        <button type="button" onClick={onSwitch} className="font-medium text-indigo-600 hover:underline">
          Create one
        </button>
      </p>

      <div className="rounded-lg bg-slate-50 p-3 text-xs text-gray-500">
        <strong>Demo accounts</strong><br />
        Buyer: <code>buyer@dr4w.io</code> / <code>Buyer@12345!</code><br />
        Vendor: <code>store@dr4w.io</code> / <code>Store@12345!</code>
      </div>
    </form>
  )
}
