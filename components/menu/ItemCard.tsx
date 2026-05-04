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
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--color-border)] flex flex-col"
    >
      {/* Image */}
      <div
        className="relative w-full aspect-[4/3] cursor-pointer"
        onClick={() => setExpanded(v => !v)}
      >
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, 33vw"
        />
        {item.isPopular && (
          <span className="absolute top-2 left-2 bg-[var(--color-primary)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            ★ Populaire
          </span>
        )}
        {item.discountPercent && (
          <span className="absolute top-2 right-2 bg-[var(--color-danger)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            -{item.discountPercent}%
          </span>
        )}
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">Indisponible</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <div className="flex gap-1 flex-wrap mb-1">
          {item.tags?.map(t => <TagBadge key={t} tag={t} />)}
        </div>
        <h3 className="font-semibold text-sm leading-tight">{name}</h3>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <p className="text-[12px] text-[var(--color-text-muted)] mt-1 leading-snug">{item.description}</p>
              <AllergenList allergens={item.allergens} />
              {item.preparationMinutes && (
                <p className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)] mt-1">
                  <Clock size={10} /> {item.preparationMinutes} min
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Price + controls */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <div>
            <span className="font-bold text-[var(--color-primary)]">
              {finalPrice.toLocaleString('fr-SN')} FCFA
            </span>
            {item.discountPercent && (
              <span className="text-[11px] text-[var(--color-text-muted)] line-through ml-1">
                {item.price.toLocaleString('fr-SN')}
              </span>
            )}
          </div>

          {item.isAvailable && (
            <div className="flex items-center gap-1">
              {inCart ? (
                <>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-7 h-7 rounded-full bg-[var(--color-border)] flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center text-sm font-bold">{quantity}</span>
                </>
              ) : null}
              <button
                onClick={() => addItem(item)}
                className="w-7 h-7 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-primary-dark)] transition-colors active:scale-90"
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
