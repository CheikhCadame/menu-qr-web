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
      className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2.5 sticky top-[62px] z-10"
      style={{ background: 'rgba(6,6,15,0.88)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {all.map(cat => (
        <button
          key={cat.id}
          data-id={cat.id}
          onClick={() => scroll(cat.id)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0"
          style={active === cat.id
            ? { background: '#F59E0B', color: '#06060F', boxShadow: '0 4px 16px rgba(245,158,11,0.35)' }
            : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.08)' }
          }
        >
          <span>{cat.icon}</span>
          <span>{lang === 'wo' ? cat.nameWolof : cat.name}</span>
        </button>
      ))}
    </div>
  )
}
