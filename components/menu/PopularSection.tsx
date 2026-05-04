'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import type { MenuItem } from '@/types'

interface Props {
  items: MenuItem[]
  lang: 'fr' | 'wo'
}

export function PopularSection({ items, lang }: Props) {
  const addItem = useCartStore(s => s.addItem)
  const ref     = useRef<HTMLDivElement>(null)

  if (!items.length) return null

  const title = lang === 'wo' ? '⭐ Ci kanam bu bëgg' : '⭐ Les incontournables'

  return (
    <section className="pt-3 pb-1">
      <h2 className="px-4 text-sm font-bold text-[var(--color-text)] mb-2">{title}</h2>
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2"
      >
        {items.map(item => {
          const name = lang === 'wo' && item.nameWolof ? item.nameWolof : item.name
          const price = item.discountPercent
            ? item.price * (1 - item.discountPercent / 100)
            : item.price

          return (
            <div
              key={item.id}
              className="flex-shrink-0 w-36 bg-white rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-sm"
            >
              <div className="relative w-full h-24">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="144px" />
              </div>
              <div className="p-2">
                <p className="text-[12px] font-semibold leading-tight line-clamp-2">{name}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] font-bold text-[var(--color-primary)]">
                    {price.toLocaleString('fr-SN')} F
                  </span>
                  <button
                    onClick={() => addItem(item)}
                    className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
