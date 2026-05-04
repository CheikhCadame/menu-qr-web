'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ChefHat, Bell, CheckCircle2, X, Trash2, CheckSquare } from 'lucide-react'
import type { Order, OrderStatus } from '@/types'
import { ORDER_STATUS_LABELS } from '@/types'
import { updateOrderStatus } from '@/lib/firestore'
import toast from 'react-hot-toast'

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending:   'confirmed',
  confirmed: 'preparing',
  preparing: 'ready',
  ready:     'delivered',
}

const STATUS_ICON: Record<string, React.ElementType> = {
  pending:   Clock,
  confirmed: CheckCircle2,
  preparing: ChefHat,
  ready:     Bell,
}

interface Props {
  orders: Order[]
  restaurantId: string
}

export function LiveOrders({ orders, restaurantId }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [deleting, setDeleting] = useState(false)

  const toggleSelect = (id: string) =>
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const selectAll    = () => setSelected(new Set(orders.map(o => o.id)))
  const clearAll     = () => setSelected(new Set())

  const deleteSelected = async () => {
    if (!selected.size) return
    setDeleting(true)
    try {
      await Promise.all([...selected].map(id => updateOrderStatus(restaurantId, id, 'cancelled')))
      toast.success(`${selected.size} commande(s) annulée(s)`)
      setSelected(new Set())
    } catch {
      toast.error('Erreur suppression')
    } finally {
      setDeleting(false)
    }
  }

  const advance = async (order: Order) => {
    const next = NEXT_STATUS[order.status]
    if (!next) return
    try {
      await updateOrderStatus(restaurantId, order.id, next)
      toast.success(`#${order.id.slice(-4).toUpperCase()} → ${ORDER_STATUS_LABELS[next].fr}`)
    } catch {
      toast.error('Erreur mise à jour')
    }
  }

  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <div className="w-16 h-16 rounded-3xl flex items-center justify-center text-3xl"
             style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          🎉
        </div>
        <p className="text-sm font-semibold text-white/50">Aucune commande active</p>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>En attente de nouvelles commandes...</p>
      </div>
    )
  }

  return (
    <div className="px-4">
      {/* Multi-select bar */}
      <div className="flex items-center justify-between py-2 mb-3">
        <button
          onClick={selected.size === orders.length ? clearAll : selectAll}
          className="flex items-center gap-1.5 text-xs font-medium transition-colors"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          <CheckSquare size={13} />
          {selected.size === orders.length ? 'Désélectionner tout' : 'Tout sélectionner'}
        </button>

        <AnimatePresence>
          {selected.size > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={deleteSelected}
              disabled={deleting}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold disabled:opacity-50"
              style={{ background: 'rgba(239,68,68,0.8)', color: 'white', boxShadow: '0 4px 16px rgba(239,68,68,0.35)' }}
            >
              <Trash2 size={12} />
              Annuler {selected.size} sélectionnée{selected.size > 1 ? 's' : ''}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Order grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
        <AnimatePresence>
          {orders.map(order => {
            const label    = ORDER_STATUS_LABELS[order.status]
            const Icon     = STATUS_ICON[order.status] ?? Clock
            const next     = NEXT_STATUS[order.status]
            const isSelected = selected.has(order.id)

            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => toggleSelect(order.id)}
                className="rounded-2xl p-4 cursor-pointer select-none transition-all relative overflow-hidden"
                style={{
                  background: isSelected ? 'rgba(239,68,68,0.08)' : 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${isSelected ? 'rgba(239,68,68,0.4)' : label.color + '40'}`,
                  boxShadow: `0 0 30px ${label.color}10`,
                }}
              >
                {/* Color accent top bar */}
                <div
                  className="absolute top-0 left-4 right-4 h-0.5 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${label.color}60, transparent)` }}
                />

                {/* Header */}
                <div className="flex items-center justify-between mb-3 pt-1">
                  <div className="flex items-center gap-2">
                    {/* Checkbox */}
                    <div
                      className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                      style={isSelected
                        ? { background: '#EF4444', border: '1px solid #EF4444' }
                        : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)' }
                      }
                    >
                      {isSelected && <X size={10} className="text-white" strokeWidth={3} />}
                    </div>

                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{ background: label.color + '20' }}
                    >
                      <Icon size={15} style={{ color: label.color }} />
                    </div>

                    <div>
                      <p className="font-bold text-sm text-white">Table {order.tableNumber}</p>
                      <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                        #{order.id.slice(-6).toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <span
                    className="text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider"
                    style={{ background: label.color + '20', color: label.color }}
                  >
                    {label.fr}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-1 mb-3 pl-1">
                  {order.items.map(item => (
                    <div key={item.menuItemId} className="flex justify-between text-xs">
                      <span style={{ color: 'rgba(255,255,255,0.55)' }}>
                        <span className="text-white font-medium">{item.quantity}×</span> {item.name}
                      </span>
                      {item.note && (
                        <span className="italic truncate max-w-24" style={{ color: '#FCD34D', opacity: 0.8 }}>
                          📝 {item.note}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div
                  className="flex items-center justify-between pt-2"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                  onClick={e => e.stopPropagation()}
                >
                  <span className="font-bold text-sm" style={{ color: '#F59E0B' }}>
                    {order.total.toLocaleString('fr-SN')} FCFA
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateOrderStatus(restaurantId, order.id, 'cancelled').catch(() => toast.error('Erreur'))}
                      className="w-7 h-7 rounded-xl flex items-center justify-center transition-all"
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#F87171' }}
                    >
                      <X size={13} />
                    </button>
                    {next && (
                      <button
                        onClick={() => advance(order)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                        style={{
                          background: label.color,
                          color: 'white',
                          boxShadow: `0 4px 12px ${label.color}40`,
                        }}
                      >
                        {ORDER_STATUS_LABELS[next].fr} →
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
