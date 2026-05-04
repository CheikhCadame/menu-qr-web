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
    <div className="flex gap-3 py-3 border-b border-[var(--color-border)] last:border-0">
      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm leading-tight">{item.name}</p>
        <p className="text-[var(--color-primary)] font-bold text-sm mt-0.5">
          {(item.price * item.quantity).toLocaleString('fr-SN')} FCFA
        </p>

        {editNote ? (
          <div className="mt-1.5 flex gap-2">
            <input
              autoFocus
              value={note}
              onChange={e => setNote(e.target.value)}
              onBlur={() => { updateNote(item.menuItemId, note); setEditNote(false) }}
              placeholder="Note pour la cuisine..."
              className="flex-1 text-xs border border-[var(--color-border)] rounded-lg px-2 py-1 focus:outline-none focus:border-[var(--color-primary)]"
            />
          </div>
        ) : (
          item.note && <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5 italic">{item.note}</p>
        )}

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <button
              onClick={() => removeItem(item.menuItemId)}
              className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <Minus size={12} />
            </button>
            <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
            <button
              onClick={() => addItem({ id: item.menuItemId, name: item.name, price: item.price, imageUrl: item.imageUrl, categoryId: item.categoryId, nameWolof: '', description: '', allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 0 })}
              className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center"
            >
              <Plus size={12} />
            </button>
          </div>
          <button
            onClick={() => setEditNote(v => !v)}
            className="ml-auto text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
          >
            <MessageSquare size={14} />
          </button>
          <button
            onClick={() => deleteItem(item.menuItemId)}
            className="text-[var(--color-danger)] opacity-60 hover:opacity-100 transition-opacity"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
