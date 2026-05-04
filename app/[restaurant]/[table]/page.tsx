'use client'

import { use, useEffect, useState } from 'react'
import { Globe, ShoppingCart, Star } from 'lucide-react'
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

  // Load restaurant on mount
  useEffect(() => {
    getRestaurant(slug).then(r => {
      if (!r) return
      setRestaurant(r)
      // Table number = last segment of slug (table-5 → 5)
      const tableNumber = tableSlug.replace(/[^0-9]/g, '') || tableSlug
      setTable(r.id, tableSlug, tableNumber)
    })
  }, [slug, tableSlug, setTable])

  // Bounce animation when item added
  const prevItems = useState(totalItems)[0]
  useEffect(() => {
    if (totalItems > 0) {
      setBounce(true)
      setTimeout(() => setBounce(false), 400)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalItems])

  if (!restaurant && !loading) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <p className="text-[var(--color-text-muted)]">Restaurant introuvable.</p>
      </div>
    )
  }

  const accentStyle = restaurant ? { '--color-primary': restaurant.primaryColor, '--color-accent': restaurant.accentColor } as React.CSSProperties : {}

  return (
    <div style={accentStyle} className="flex flex-col min-h-dvh pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-[var(--color-border)] safe-top">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="font-bold text-base leading-tight">
              {restaurant?.name ?? 'Chargement...'}
            </h1>
            <p className="text-xs text-[var(--color-text-muted)]">
              Table {tableSlug.replace(/[^0-9]/g, '') || tableSlug}
              {!restaurant?.isOpen && (
                <span className="ml-2 text-[var(--color-danger)]">· Fermé</span>
              )}
            </p>
          </div>
          <button
            onClick={() => setLang(lang === 'fr' ? 'wo' : 'fr')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--color-border)] text-xs font-medium hover:bg-gray-50 transition-colors"
          >
            <Globe size={13} />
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

      {/* Popular strip */}
      {!search && activeCategory === 'all' && (
        <PopularSection items={popular} lang={lang} />
      )}

      {/* Menu grid */}
      {search && (
        <p className="px-4 pt-2 text-xs text-[var(--color-text-muted)]">
          {items.length} {lang === 'wo' ? 'résultat(s)' : 'résultat(s) pour'} « {search} »
        </p>
      )}
      <MenuGrid items={items} lang={lang} loading={loading && !restaurant} />

      {/* Cart FAB */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.button
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 20 }}
            onClick={() => setCartOpen(true)}
            className={`fixed bottom-6 right-4 z-30 bg-[var(--color-primary)] text-white rounded-full px-5 py-3.5 flex items-center gap-2.5 shadow-lg font-semibold text-sm ${cartBounce ? 'cart-bounce' : ''}`}
          >
            <ShoppingCart size={18} />
            <span>{totalItems} article{totalItems > 1 ? 's' : ''}</span>
            <Star size={12} className="opacity-70" />
          </motion.button>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} restaurantSlug={slug} />
    </div>
  )
}
