'use client'

import { use, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Star } from 'lucide-react'
import { useOrder } from '@/hooks/useOrder'
import { useCartStore } from '@/store/cart'
import { OrderTracker } from '@/components/order/OrderTracker'
import { getRestaurant } from '@/lib/firestore'
import { useState } from 'react'
import type { Restaurant } from '@/types'

interface Props {
  params: Promise<{ restaurant: string; orderId: string }>
}

export default function OrderPage({ params }: Props) {
  const { restaurant: slug, orderId } = use(params)
  const lang = useCartStore(s => s.lang)
  const restaurantId = useCartStore(s => s.restaurantId)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)

  const effectiveRestaurantId = restaurantId || 'demo_restaurant'
  const { order, loading } = useOrder(effectiveRestaurantId, orderId)

  useEffect(() => {
    if (!restaurantId) {
      getRestaurant(slug).then(setRestaurant)
    }
  }, [slug, restaurantId])

  const showReview = order?.status === 'delivered' && (restaurant?.googleReviewUrl || order)

  if (loading && !order) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-dvh gap-4">
        <p className="text-[var(--color-text-muted)]">
          {lang === 'wo' ? 'Commande bi gëna fàtte.' : 'Commande introuvable.'}
        </p>
        <Link href={`/${slug}/table-1`} className="text-[var(--color-primary)] text-sm underline">
          Retour au menu
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)] bg-white">
        <Link
          href={`/${slug}/${order.tableId}`}
          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="font-bold text-base">
            {lang === 'wo' ? 'Sa commande' : 'Votre commande'}
          </h1>
          <p className="text-xs text-[var(--color-text-muted)] font-mono">
            {orderId.startsWith('demo_') ? '⚠️ DEMO — pas dans Firebase' : `restaurantId: ${effectiveRestaurantId}`}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-600 font-medium">Live</span>
        </div>
      </header>

      {/* Tracker */}
      <div className="flex-1 overflow-y-auto">
        <OrderTracker order={order} lang={lang} />

        {/* Google Review CTA after delivery */}
        {showReview && (
          <div className="mx-4 mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-center">
            <Star size={28} className="text-amber-500 mx-auto mb-2" />
            <p className="font-bold text-sm mb-1">
              {lang === 'wo' ? 'Bëgg nga commande bi ?' : 'Vous avez aimé ?'}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mb-3">
              {lang === 'wo'
                ? 'Dëgëna noo sa xëy ci Google'
                : 'Laissez-nous un avis Google, ça prend 10 secondes !'}
            </p>
            <a
              href={restaurant?.googleReviewUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 bg-[var(--color-primary)] text-white text-sm font-bold rounded-full"
            >
              ⭐ Donner un avis
            </a>
          </div>
        )}

        {/* Back to menu */}
        <div className="px-4 pb-8">
          <Link
            href={`/${slug}/${order.tableId}`}
            className="block w-full text-center py-3 rounded-2xl border border-[var(--color-border)] text-sm text-[var(--color-text-muted)] font-medium"
          >
            {lang === 'wo' ? 'Dellu ci kanam' : 'Retour au menu'}
          </Link>
        </div>
      </div>
    </div>
  )
}
