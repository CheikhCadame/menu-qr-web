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
  const [split, setSplit]     = useState(1)
  const [payment, setPayment] = useState<PaymentMethod>('wave')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const items        = useCartStore(s => s.items)
  const lang         = useCartStore(s => s.lang)
  const subtotal     = useCartStore(s => s.items.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const tax          = Math.round(subtotal * 0.10)
  const total        = subtotal + tax
  const restaurantId = useCartStore(s => s.restaurantId)
  const tableId      = useCartStore(s => s.tableId)
  const tableNumber  = useCartStore(s => s.tableNumber)
  const clearCart    = useCartStore(s => s.clearCart)

  const t = (fr: string, wo: string) => lang === 'wo' ? wo : fr

  const handleOrder = async () => {
    if (!items.length) return
    setLoading(true)
    try {
      const orderId = await createOrder({
        tableId, tableNumber, restaurantId, restaurantSlug, items,
        status: 'pending', paymentMethod: payment, subtotal, tax, total,
        splitCount: split, createdAt: new Date().toISOString(),
      })

      if (payment === 'wave' || payment === 'orange_money') {
        const res  = await fetch('/api/payment/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId, amount: total, payment, restaurantId }),
        })
        const data = await res.json()
        if (data.paymentUrl) { clearCart(); window.location.href = data.paymentUrl; return }
      }

      const isDemo = orderId.startsWith('demo_')
      clearCart(); onClose()
      toast.success(
        isDemo
          ? `DEMO — restaurantId: "${restaurantId}"`
          : `Commande envoyée ! #${orderId.slice(-6).toUpperCase()}`,
        { duration: 8000 }
      )
      router.push(`/${restaurantSlug}/order/${orderId}`)
    } catch {
      toast.error(t('Erreur, réessayez.', 'Am na njëkk.'))
    } finally {
      setLoading(false)
    }
  }

  const itemCount = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl max-h-[90dvh] flex flex-col safe-bottom"
            style={{
              background: 'rgba(8,8,18,0.97)',
              backdropFilter: 'blur(24px)',
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-2 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.25)' }}>
                  <ShoppingBag size={17} className="text-amber-400" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-white">{t('Mon panier', 'Sa panier')}</h2>
                  <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{itemCount} article{itemCount > 1 ? 's' : ''}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-12 gap-3">
                <div className="w-16 h-16 rounded-3xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <ShoppingBag size={28} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.2)' }} />
                </div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {t('Votre panier est vide', 'Panier bi xol na')}
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 pt-2">
                {items.map(item => <CartItem key={item.menuItemId} item={item} />)}
                <SplitBill total={total} splitCount={split} onChange={setSplit} lang={lang} />
                <PaymentSelector selected={payment} onChange={setPayment} lang={lang} />
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 pt-4 pb-6" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    <span>{t('Sous-total', 'Prix')}</span>
                    <span>{subtotal.toLocaleString('fr-SN')} FCFA</span>
                  </div>
                  <div className="flex justify-between text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    <span>TVA (10%)</span>
                    <span>{tax.toLocaleString('fr-SN')} FCFA</span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-white pt-1">
                    <span>Total</span>
                    <span style={{ color: '#F59E0B' }}>{total.toLocaleString('fr-SN')} FCFA</span>
                  </div>
                </div>

                <button
                  onClick={handleOrder}
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl font-bold text-base flex items-center justify-center gap-2 disabled:opacity-60 active:scale-[0.98] transition-transform"
                  style={{
                    background: 'linear-gradient(135deg, #F59E0B, #F97316)',
                    color: '#06060F',
                    boxShadow: '0 6px 24px rgba(245,158,11,0.4)',
                  }}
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
