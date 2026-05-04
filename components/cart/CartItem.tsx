'use client'

import Image from 'next/image'
import { Minus, Plus, Trash2, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cart'
import type { CartItem as CartItemType } from '@/types'

export function CartItem({ item }: { item: CartItemType }) {
  const [editNote, setEditNote] = useState(false)
  const [note, setNote]         = useState(item.note)
  const addItem    = useCartStore(s => s.addItem)
  const removeItem = useCartStore(s => s.removeItem)
  const deleteItem = useCartStore(s => s.deleteItem)
  const updateNote = useCartStore(s => s.updateNote)

  return (
    <div className="flex gap-3 py-3.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      {/* Image */}
      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,6,15,0.3), transparent)' }} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-white leading-tight">{item.name}</p>
        <p className="font-bold text-sm mt-0.5" style={{ color: '#F59E0B' }}>
          {(item.price * item.quantity).toLocaleString('fr-SN')} FCFA
        </p>

        {editNote ? (
          <div className="mt-1.5">
            <input
              autoFocus
              value={note}
              onChange={e => setNote(e.target.value)}
              onBlur={() => { updateNote(item.menuItemId, note); setEditNote(false) }}
              placeholder="Note pour la cuisine..."
              className="w-full text-xs px-2.5 py-1.5 rounded-lg text-white placeholder-white/30 focus:outline-none transition-all"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(245,158,11,0.4)',
              }}
            />
          </div>
        ) : (
          item.note && (
            <p className="text-[11px] italic mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {item.note}
            </p>
          )
        )}

        {/* Controls */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => removeItem(item.menuItemId)}
              className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
              style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}
            >
              <Minus size={11} />
            </button>
            <span className="w-5 text-center text-sm font-bold text-white">{item.quantity}</span>
            <button
              onClick={() => addItem({ id: item.menuItemId, name: item.name, price: item.price, imageUrl: item.imageUrl, categoryId: item.categoryId, nameWolof: '', description: '', allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 0 })}
              className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
              style={{ background: '#F59E0B', color: '#06060F' }}
            >
              <Plus size={11} />
            </button>
          </div>
          <button
            onClick={() => setEditNote(v => !v)}
            className="ml-auto transition-colors"
            style={{ color: editNote ? '#F59E0B' : 'rgba(255,255,255,0.3)' }}
          >
            <MessageSquare size={14} />
          </button>
          <button
            onClick={() => deleteItem(item.menuItemId)}
            className="transition-opacity hover:opacity-100"
            style={{ color: '#F87171', opacity: 0.5 }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
