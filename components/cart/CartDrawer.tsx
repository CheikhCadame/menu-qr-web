'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useCartStore } from '@/store/cart'
import { createOrder } from '@/lib/firestore'
import type { PaymentMethod } from '@/types'
import { CartItem } from './CartItem'
import { SplitBill } from './SplitBill'
import { PaymentSelector } from './PaymentSelector'

interface Props {
  open: boolean
  onClose: () => void
  restaurantSlug: string
}

export function CartDrawer({ open, onClose, restaurantSlug }: Props) {
  const [split, setSplit]       = useState(1)
  const [payment, setPayment]   = useState<PaymentMethod>('wave')
  const [loading, setLoading]   = useState(false)
  const router = useRouter()

  const items    = useCartStore(s => s.items)
  const lang     = useCartStore(s => s.lang)
  const subtotal = useCartStore(s => s.items.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const tax      = Math.round(subtotal * 0.10)
  const total    = subtotal + tax
  const restaurantId = useCartStore(s => s.restaurantId)
  const tableId     = useCartStore(s => s.tableId)
  const tableNumber = useCartStore(s => s.tableNumber)
  const clearCart   = useCartStore(s => s.clearCart)

  const t = (fr: string, wo: string) => lang === 'wo' ? wo : fr

  const handleOrder = async () => {
    if (!items.length) return
    setLoading(true)
    try {
      const orderId = await createOrder({
        tableId,
        tableNumber,
        restaurantId,
        restaurantSlug,
        items,
        status: 'pending',
        paymentMethod: payment,
        subtotal,
        tax,
        total,
        splitCount: split,
        createdAt: new Date().toISOString(),
      })

      if (payment === 'wave' || payment === 'orange_money') {
        // Initiate CinetPay payment
        const res = await fetch('/api/payment/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId, amount: total, payment, restaurantId }),
        })
        const data = await res.json()
        if (data.paymentUrl) {
          clearCart()
          window.location.href = data.paymentUrl
          return
        }
      }

      // Cash payment — go directly to order tracking
      const isDemo = orderId.startsWith('demo_')
      clearCart()
      onClose()
      toast.success(
        isDemo
          ? `DEMO — restaurantId: "${restaurantId}"`
          : `OK — restaurantId: "${restaurantId}" | #${orderId.slice(-6).toUpperCase()}`,
        { duration: 8000 }
      )
      router.push(`/${restaurantSlug}/order/${orderId}`)
    } catch {
      toast.error(t('Erreur, réessayez.', 'Am na njëkk.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-background)] rounded-t-3xl max-h-[90dvh] flex flex-col safe-bottom"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[var(--color-primary)]" />
                <h2 className="font-bold text-lg">{t('Mon panier', 'Sa panier')}</h2>
                <span className="bg-[var(--color-primary)] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-12 text-[var(--color-text-muted)]">
                <ShoppingBag size={40} strokeWidth={1} />
                <p className="mt-3 text-sm">{t('Votre panier est vide', 'Panier bi xol na')}</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5">
                {items.map(item => <CartItem key={item.menuItemId} item={item} />)}
                <SplitBill total={total} splitCount={split} onChange={setSplit} lang={lang} />
                <PaymentSelector selected={payment} onChange={setPayment} lang={lang} />
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 pt-3 pb-5 border-t border-[var(--color-border)] space-y-1.5">
                <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                  <span>{t('Sous-total', 'Prix')}</span>
                  <span>{subtotal.toLocaleString('fr-SN')} FCFA</span>
                </div>
                <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                  <span>TVA (10%)</span>
                  <span>{tax.toLocaleString('fr-SN')} FCFA</span>
                </div>
                <div className="flex justify-between font-bold text-base mt-1">
                  <span>Total</span>
                  <span className="text-[var(--color-primary)]">{total.toLocaleString('fr-SN')} FCFA</span>
                </div>

                <button
                  onClick={handleOrder}
                  disabled={loading}
                  className="w-full mt-3 py-3.5 rounded-2xl bg-[var(--color-primary)] text-white font-bold text-base flex items-center justify-center gap-2 disabled:opacity-70 active:scale-[0.98] transition-transform"
                >
                  {loading
                    ? <Loader2 size={18} className="animate-spin" />
                    : t('Commander', 'Yónnee')
                  }
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
