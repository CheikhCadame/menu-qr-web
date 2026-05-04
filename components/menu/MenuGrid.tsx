'use client'

import { motion } from 'framer-motion'
import type { MenuItem } from '@/types'
import { ItemCard } from './ItemCard'

interface Props {
  items: MenuItem[]
  lang: 'fr' | 'wo'
  loading?: boolean
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[var(--color-border)]">
      <div className="aspect-[4/3] shimmer" />
      <div className="p-3 space-y-2">
        <div className="h-3 shimmer rounded w-3/4" />
        <div className="h-3 shimmer rounded w-1/2" />
        <div className="flex justify-between mt-3">
          <div className="h-4 shimmer rounded w-16" />
          <div className="h-7 w-7 shimmer rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function MenuGrid({ items, lang, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 px-4 py-3">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-[var(--color-text-muted)]">
        <span className="text-4xl mb-2">🔍</span>
        <p className="text-sm">{lang === 'wo' ? 'Dëkk benn lekk.' : 'Aucun plat trouvé.'}</p>
      </div>
    )
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-2 gap-3 px-4 py-3"
    >
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
        >
          <ItemCard item={item} lang={lang} />
        </motion.div>
      ))}
    </motion.div>
  )
}
