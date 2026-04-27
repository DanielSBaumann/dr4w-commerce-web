import { useState } from 'react'
import { Modal } from '../../components/ui/Modal'
import { LoginForm } from './LoginForm'
import { RegisterForm } from './RegisterForm'

interface AuthModalProps {
  open: boolean
  onClose: () => void
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')

  const handleSuccess = () => {
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} className="max-w-sm">
      {mode === 'login' ? (
        <LoginForm onSuccess={handleSuccess} onSwitch={() => setMode('register')} />
      ) : (
        <RegisterForm onSuccess={handleSuccess} onSwitch={() => setMode('login')} />
      )}
    </Modal>
  )
}
