'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Clock, ChefHat, Bell, Utensils } from 'lucide-react'
import type { Order, OrderStatus } from '@/types'
import { ORDER_STATUS_LABELS } from '@/types'

const STEPS: { status: OrderStatus; icon: React.ElementType; fr: string }[] = [
  { status: 'confirmed', icon: CheckCircle2, fr: 'Confirmée' },
  { status: 'preparing', icon: ChefHat,      fr: 'En préparation' },
  { status: 'ready',     icon: Bell,         fr: 'Prête !' },
  { status: 'delivered', icon: Utensils,     fr: 'Servie' },
]

const STATUS_ORDER: OrderStatus[] = ['pending', 'confirmed', 'preparing', 'ready', 'delivered']

interface Props {
  order: Order
  lang: 'fr' | 'wo'
}

export function OrderTracker({ order, lang }: Props) {
  const currentIdx = STATUS_ORDER.indexOf(order.status)
  const label      = ORDER_STATUS_LABELS[order.status]

  return (
    <div className="px-4 py-6">
      {/* Status badge */}
      <div className="flex flex-col items-center mb-8">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: order.status === 'preparing' || order.status === 'ready' ? Infinity : 0, duration: 2 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
          style={{ backgroundColor: label.color + '20' }}
        >
          {order.status === 'preparing' ? (
            <ChefHat size={36} style={{ color: label.color }} />
          ) : order.status === 'ready' ? (
            <Bell size={36} style={{ color: label.color }} />
          ) : order.status === 'delivered' ? (
            <Utensils size={36} style={{ color: label.color }} />
          ) : order.status === 'cancelled' ? (
            <span className="text-3xl">❌</span>
          ) : (
            <Clock size={36} style={{ color: label.color }} />
          )}
        </motion.div>
        <h2 className="text-xl font-bold" style={{ color: label.color }}>
          {lang === 'wo' ? label.wo : label.fr}
        </h2>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          Table {order.tableNumber} · #{order.id.slice(-6).toUpperCase()}
        </p>
      </div>

      {/* Progress steps */}
      {order.status !== 'cancelled' && (
        <div className="flex items-center justify-between relative mb-8">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200" />
          <motion.div
            className="absolute top-4 left-0 h-0.5 bg-[var(--color-primary)]"
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(0, (currentIdx - 1) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          {STEPS.map((step, i) => {
            const stepIdx   = STATUS_ORDER.indexOf(step.status)
            const done      = currentIdx >= stepIdx
            const active    = order.status === step.status
            const Icon      = step.icon
            return (
              <div key={step.status} className="relative flex flex-col items-center gap-2 z-10">
                <motion.div
                  animate={active ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    done
                      ? 'bg-[var(--color-primary)] border-[var(--color-primary)]'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <Icon size={14} className={done ? 'text-white' : 'text-gray-300'} />
                </motion.div>
                <span className={`text-[10px] font-medium text-center max-w-16 ${done ? 'text-[var(--color-text)]' : 'text-gray-300'}`}>
                  {step.fr}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Items recap */}
      <div className="bg-white rounded-2xl border border-[var(--color-border)] p-4">
        <h3 className="font-semibold text-sm mb-3">{lang === 'wo' ? 'Sa commande' : 'Votre commande'}</h3>
        <div className="space-y-2">
          {order.items.map(item => (
            <div key={item.menuItemId} className="flex justify-between text-sm">
              <span className="text-[var(--color-text-muted)]">{item.quantity}× {item.name}</span>
              <span className="font-medium">{(item.price * item.quantity).toLocaleString('fr-SN')} F</span>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--color-border)] mt-3 pt-3 flex justify-between font-bold">
          <span>Total</span>
          <span className="text-[var(--color-primary)]">{order.total.toLocaleString('fr-SN')} FCFA</span>
        </div>
      </div>
    </div>
  )
}
