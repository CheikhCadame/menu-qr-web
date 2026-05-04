'use client'

import { use, useEffect, useState } from 'react'
import { Globe, ShoppingCart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/cart'
import { getRestaurant } from '@/lib/firestore'
import { useMenu } from '@/hooks/useMenu'
import { CategoryTabs } from '@/components/menu/CategoryTabs'
import { SearchBar } from '@/components/menu/SearchBar'
import { PopularSection } from '@/components/menu/PopularSection'
import { MenuGrid } from '@/components/menu/MenuGrid'
import { CartDrawer } from '@/components/cart/CartDrawer'
import type { Restaurant } from '@/types'

const FOOD_IMGS = [
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=320&q=70',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=320&q=70',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=320&q=70',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=320&q=70',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=320&q=70',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=320&q=70',
  'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=320&q=70',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=320&q=70',
  'https://images.unsplash.com/photo-1559847844-5315695dadae?w=320&q=70',
  'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=320&q=70',
]

const SLOT = 192
const STRIP_PX = FOOD_IMGS.length * SLOT

function FoodStrip({ reverse = false, opacity = 0.28 }: { reverse?: boolean; opacity?: number }) {
  const imgs = [...FOOD_IMGS, ...FOOD_IMGS]
  return (
    <div className="overflow-hidden w-full pointer-events-none" style={{ opacity }}>
      <motion.div
        className="flex"
        style={{ width: imgs.length * SLOT }}
        animate={{ x: reverse ? [-STRIP_PX, 0] : [0, -STRIP_PX] }}
        transition={{ duration: reverse ? 45 : 32, repeat: Infinity, ease: 'linear' }}
      >
        {imgs.map((src, i) => (
          <div key={i} className="flex-shrink-0 mr-4">
            <img src={src} alt="" draggable={false} className="w-44 h-28 rounded-2xl object-cover select-none" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      <div className="absolute inset-0 bg-[#06060F]" />

      <div className="absolute top-16 left-0 right-0"><FoodStrip opacity={0.25} /></div>
      <div className="absolute top-[55%] left-0 right-0"><FoodStrip reverse opacity={0.15} /></div>
      <div className="absolute bottom-10 left-0 right-0"><FoodStrip opacity={0.18} /></div>

      <div className="absolute inset-0 bg-[#06060F]/78" />

      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 500, height: 500, top: '-5%', right: '-10%', background: 'radial-gradient(circle, #F59E0B, #F97316)', opacity: 0.1 }}
        animate={{ x: [0, -80, 60, 0], y: [0, 80, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 400, height: 400, bottom: '10%', left: '-5%', background: 'radial-gradient(circle, #EF4444, #F97316)', opacity: 0.07 }}
        animate={{ x: [0, 80, -40, 0], y: [0, -80, 60, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 300, height: 300, top: '40%', right: '20%', background: 'radial-gradient(circle, #8B5CF6, #EC4899)', opacity: 0.06 }}
        animate={{ x: [0, -60, 40, 0], y: [0, 60, -80, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      />

      <div
        className="absolute inset-0"
        style={{ opacity: 0.03, backgroundImage: 'radial-gradient(circle, #F59E0B 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
    </div>
  )
}

interface Props {
  params: Promise<{ restaurant: string; table: string }>
}

export default function MenuPage({ params }: Props) {
  const { restaurant: slug, table: tableSlug } = use(params)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [cartOpen, setCartOpen]     = useState(false)
  const [cartBounce, setBounce]     = useState(false)

  const setTable   = useCartStore(s => s.setTable)
  const setLang    = useCartStore(s => s.setLang)
  const lang       = useCartStore(s => s.lang)
  const totalItems = useCartStore(s => s.items.reduce((sum, i) => sum + i.quantity, 0))

  const { items, categories, popular, loading, search, setSearch, activeCategory, setCategory } =
    useMenu(restaurant?.id ?? '')

  useEffect(() => {
    getRestaurant(slug).then(r => {
      if (!r) return
      setRestaurant(r)
      const tableNumber = tableSlug.replace(/[^0-9]/g, '') || tableSlug
      setTable(r.id, tableSlug, tableNumber)
    })
  }, [slug, tableSlug, setTable])

  const prevItems = useState(totalItems)[0]
  useEffect(() => {
    if (totalItems > 0) {
      setBounce(true)
      setTimeout(() => setBounce(false), 400)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalItems])

  const tableNum = tableSlug.replace(/[^0-9]/g, '') || tableSlug

  if (!restaurant && !loading) {
    return (
      <div className="flex items-center justify-center min-h-dvh bg-[#06060F]">
        <p className="text-white/40">Restaurant introuvable.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-dvh pb-28">
      <AnimatedBackground />

      {/* Header */}
      <header
        className="sticky top-0 z-20 px-4 py-3 safe-top"
        style={{ background: 'rgba(6,6,15,0.9)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold text-base text-white leading-tight">
              {restaurant?.name ?? 'Chargement...'}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' }}
              >
                Table {tableNum}
              </span>
              {restaurant && !restaurant.isOpen && (
                <span className="text-[11px] text-red-400">· Fermé</span>
              )}
            </div>
          </div>
          <button
            onClick={() => setLang(lang === 'fr' ? 'wo' : 'fr')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}
          >
            <Globe size={12} />
            {lang === 'fr' ? 'Wolof' : 'Français'}
          </button>
        </div>
      </header>

      {/* Search */}
      <SearchBar value={search} onChange={setSearch} lang={lang} />

      {/* Categories */}
      {!search && (
        <CategoryTabs categories={categories} active={activeCategory} onChange={setCategory} />
      )}

      {/* Popular */}
      {!search && activeCategory === 'all' && (
        <PopularSection items={popular} lang={lang} />
      )}

      {/* Search result label */}
      {search && (
        <p className="px-4 pt-2 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {items.length} résultat{items.length > 1 ? 's' : ''} pour « {search} »
        </p>
      )}

      {/* Grid */}
      <MenuGrid items={items} lang={lang} loading={loading && !restaurant} />

      {/* Cart FAB */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.button
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 20 }}
            onClick={() => setCartOpen(true)}
            className={`fixed bottom-6 right-4 z-30 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold text-sm ${cartBounce ? 'cart-bounce' : ''}`}
            style={{
              background: 'linear-gradient(135deg, #F59E0B, #F97316)',
              color: '#06060F',
              boxShadow: '0 8px 32px rgba(245,158,11,0.45)',
            }}
          >
            <ShoppingCart size={18} />
            <span>{totalItems} article{totalItems > 1 ? 's' : ''}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} restaurantSlug={slug} />
    </div>
  )
}
