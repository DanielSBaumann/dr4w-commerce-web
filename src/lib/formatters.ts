export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))
}

export const CATEGORY_LABELS: Record<string, string> = {
  ELECTRONICS:  'Electronics',
  ACCESSORIES:  'Accessories',
  FASHION:      'Fashion',
  SPORTS:       'Sports',
  KIDS:         'Kids',
  BOOKS:        'Books',
}
