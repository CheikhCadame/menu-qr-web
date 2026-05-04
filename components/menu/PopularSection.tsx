'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Plus, Flame } from 'lucide-react'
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

  const title = lang === 'wo' ? 'Ci kanam bu bëgg' : 'Les incontournables'

  return (
    <section className="pt-4 pb-2">
      <div className="flex items-center gap-2 px-4 mb-3">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
          <Flame size={13} className="text-amber-400" />
        </div>
        <h2 className="text-sm font-bold text-white">{title}</h2>
      </div>

      <div ref={ref} className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2">
        {items.map(item => {
          const name  = lang === 'wo' && item.nameWolof ? item.nameWolof : item.name
          const price = item.discountPercent
            ? item.price * (1 - item.discountPercent / 100)
            : item.price

          return (
            <div
              key={item.id}
              className="flex-shrink-0 w-36 rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.09)',
              }}
            >
              <div className="relative w-full h-24 overflow-hidden">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="144px" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,6,15,0.5) 0%, transparent 60%)' }} />
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-semibold leading-tight line-clamp-2 text-white">{name}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] font-bold" style={{ color: '#F59E0B' }}>
                    {price.toLocaleString('fr-SN')} F
                  </span>
                  <button
                    onClick={() => addItem(item)}
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-all active:scale-90"
                    style={{ background: '#F59E0B', color: '#06060F', boxShadow: '0 4px 10px rgba(245,158,11,0.4)' }}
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
