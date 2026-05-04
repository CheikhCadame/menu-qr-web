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
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="aspect-[4/3] animate-pulse" style={{ background: 'rgba(255,255,255,0.06)' }} />
      <div className="p-3 space-y-2">
        <div className="h-2.5 rounded-full w-3/4 animate-pulse" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <div className="h-2.5 rounded-full w-1/2 animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />
        <div className="flex justify-between mt-3 items-center">
          <div className="h-4 rounded-full w-16 animate-pulse" style={{ background: 'rgba(245,158,11,0.15)' }} />
          <div className="h-7 w-7 rounded-full animate-pulse" style={{ background: 'rgba(245,158,11,0.2)' }} />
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
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <div className="text-4xl">🔍</div>
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {lang === 'wo' ? 'Dëkk benn lekk.' : 'Aucun plat trouvé.'}
        </p>
      </div>
    )
  }

  return (
    <motion.div layout className="grid grid-cols-2 gap-3 px-4 py-3">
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
