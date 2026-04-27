import { cn } from '../../lib/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'discount' | 'success' | 'warning' | 'info'
  className?: string
}

const variants = {
  default:  'bg-gray-100 text-gray-700',
  discount: 'bg-red-100 text-red-600',
  success:  'bg-emerald-100 text-emerald-700',
  warning:  'bg-amber-100 text-amber-700',
  info:     'bg-indigo-100 text-indigo-700',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}
