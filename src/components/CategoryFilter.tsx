import { cn } from '../lib/cn'
import { CATEGORY_LABELS } from '../lib/formatters'
import type { Category } from '../types/api'

const CATEGORIES: Category[] = ['ELECTRONICS', 'ACCESSORIES', 'FASHION', 'SPORTS', 'KIDS', 'BOOKS']

interface CategoryFilterProps {
  selected: Category | undefined
  onChange: (cat: Category | undefined) => void
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      <button
        onClick={() => onChange(undefined)}
        className={cn(
          'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
          !selected
            ? 'bg-indigo-600 text-white'
            : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600',
        )}
      >
        All
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat === selected ? undefined : cat)}
          className={cn(
            'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
            selected === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600',
          )}
        >
          {CATEGORY_LABELS[cat]}
        </button>
      ))}
    </div>
  )
}
