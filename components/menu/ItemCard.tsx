'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Clock } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import type { MenuItem } from '@/types'
import { TagBadge, AllergenList } from './AllergenBadge'

interface Props {
  item: MenuItem
  lang: 'fr' | 'wo'
}

export function ItemCard({ item, lang }: Props) {
  const [expanded, setExpanded] = useState(false)
  const addItem    = useCartStore(s => s.addItem)
  const removeItem = useCartStore(s => s.removeItem)
  const quantity   = useCartStore(s => s.getQuantity(item.id))
  const inCart     = useCartStore(s => s.isInCart(item.id))

  const finalPrice = item.discountPercent
    ? item.price * (1 - item.discountPercent / 100)
    : item.price

  const name = lang === 'wo' && item.nameWolof ? item.nameWolof : item.name

  return (
    <motion.div
      layout
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.09)',
      }}
    >
      {/* Image */}
      <div
        className="relative w-full aspect-[4/3] cursor-pointer overflow-hidden"
        onClick={() => setExpanded(v => !v)}
      >
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 640px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,6,15,0.6) 0%, transparent 50%)' }} />

        {item.isPopular && (
          <span
            className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: '#F59E0B', color: '#06060F' }}
          >
            ★ Populaire
          </span>
        )}
        {item.discountPercent && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            -{item.discountPercent}%
          </span>
        )}
        {!item.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(6,6,15,0.7)' }}>
            <span className="text-white/80 font-semibold text-sm">Indisponible</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <div className="flex gap-1 flex-wrap mb-1">
          {item.tags?.map(t => <TagBadge key={t} tag={t} />)}
        </div>
        <h3 className="font-semibold text-sm leading-tight text-white">{name}</h3>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <p className="text-[12px] mt-1 leading-snug" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {item.description}
              </p>
              <AllergenList allergens={item.allergens} />
              {item.preparationMinutes && (
                <p className="flex items-center gap-1 text-[11px] mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  <Clock size={10} /> {item.preparationMinutes} min
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Price + controls */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <div>
            <span className="font-bold text-sm" style={{ color: '#F59E0B' }}>
              {finalPrice.toLocaleString('fr-SN')} F
            </span>
            {item.discountPercent && (
              <span className="text-[11px] line-through ml-1" style={{ color: 'rgba(255,255,255,0.25)' }}>
                {item.price.toLocaleString('fr-SN')}
              </span>
            )}
          </div>

          {item.isAvailable && (
            <div className="flex items-center gap-1">
              {inCart && (
                <>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)' }}
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-5 text-center text-sm font-bold text-white">{quantity}</span>
                </>
              )}
              <button
                onClick={() => addItem(item)}
                className="w-7 h-7 rounded-full text-[#06060F] flex items-center justify-center transition-all active:scale-90"
                style={{ background: '#F59E0B', boxShadow: '0 4px 12px rgba(245,158,11,0.4)' }}
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
