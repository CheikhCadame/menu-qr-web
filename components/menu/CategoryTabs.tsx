'use client'

import { useRef } from 'react'
import type { MenuCategory } from '@/types'
import { useCartStore } from '@/store/cart'

interface Props {
  categories: MenuCategory[]
  active: string
  onChange: (id: string) => void
}

export function CategoryTabs({ categories, active, onChange }: Props) {
  const lang = useCartStore(s => s.lang)
  const ref  = useRef<HTMLDivElement>(null)

  const scroll = (id: string) => {
    onChange(id)
    const btn = ref.current?.querySelector(`[data-id="${id}"]`) as HTMLElement
    btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }

  const all = [{ id: 'all', name: 'Tout', nameWolof: 'Yëpp', icon: '🍴', order: -1 }, ...categories]

  return (
    <div
      ref={ref}
      className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2 sticky top-0 z-10 bg-[var(--color-background)] border-b border-[var(--color-border)]"
    >
      {all.map(cat => (
        <button
          key={cat.id}
          data-id={cat.id}
          onClick={() => scroll(cat.id)}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all
            ${active === cat.id
              ? 'bg-[var(--color-primary)] text-white shadow-sm'
              : 'bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'}
          `}
        >
          <span>{cat.icon}</span>
          <span>{lang === 'wo' ? cat.nameWolof : cat.name}</span>
        </button>
      ))}
    </div>
  )
}
