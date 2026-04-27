import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { register } from '../../api/auth'
import { useAuthStore } from '../../stores/authStore'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import type { AxiosError } from 'axios'

interface RegisterFormProps {
  onSuccess: () => void
  onSwitch: () => void
}

export function RegisterForm({ onSuccess, onSwitch }: RegisterFormProps) {
  const setAuth = useAuthStore((s) => s.setAuth)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [serverError, setServerError] = useState('')

  const mutation = useMutation({
    mutationFn: () => register({ name, email, password, role: 'BUYER' }),
    onSuccess: (data) => {
      setAuth(data)
      onSuccess()
    },
    onError: (err: AxiosError<{ detail?: string }>) => {
      const status = err.response?.status
      if (status === 409) setServerError('This email is already registered.')
      else setServerError('Something went wrong. Please try again.')
    },
  })

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setServerError(''); mutation.mutate() }}
      className="flex flex-col gap-4"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Create account</h2>
        <p className="mt-1 text-sm text-gray-500">Join DR4W Commerce today</p>
      </div>

      <Input
        label="Full name"
        type="text"
        autoComplete="name"
        required
        minLength={2}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
        autoComplete="new-password"
        required
        minLength={8}
        placeholder="Minimum 8 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{serverError}</p>
      )}

      <Button type="submit" loading={mutation.isPending} className="w-full" size="lg">
        Create Account
      </Button>

      <p className="text-center text-sm text-gray-500">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch} className="font-medium text-indigo-600 hover:underline">
          Sign in
        </button>
      </p>
    </form>
  )
}
