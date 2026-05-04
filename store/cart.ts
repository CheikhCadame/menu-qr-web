import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, MenuItem } from '@/types'

interface CartStore {
  items: CartItem[]
  restaurantId: string
  tableId: string
  tableNumber: string
  lang: 'fr' | 'wo'

  setTable: (restaurantId: string, tableId: string, tableNumber: string) => void
  setLang: (lang: 'fr' | 'wo') => void
  addItem: (item: MenuItem, note?: string) => void
  removeItem: (menuItemId: string) => void
  deleteItem: (menuItemId: string) => void
  updateNote: (menuItemId: string, note: string) => void
  clearCart: () => void

  // Computed
  totalItems: number
  subtotal: number
  tax: number
  total: number
  isInCart: (id: string) => boolean
  getQuantity: (id: string) => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: '',
      tableId: '',
      tableNumber: '',
      lang: 'fr',

      setTable: (restaurantId, tableId, tableNumber) =>
        set({ restaurantId, tableId, tableNumber }),

      setLang: (lang) => set({ lang }),

      addItem: (menuItem, note = '') => {
        const items = get().items
        const existing = items.findIndex(i => i.menuItemId === menuItem.id)
        if (existing >= 0) {
          const updated = [...items]
          updated[existing] = { ...updated[existing], quantity: updated[existing].quantity + 1 }
          set({ items: updated })
        } else {
          const finalPrice = menuItem.discountPercent
            ? menuItem.price * (1 - menuItem.discountPercent / 100)
            : menuItem.price
          set({
            items: [...items, {
              menuItemId: menuItem.id,
              name: menuItem.name,
              price: finalPrice,
              imageUrl: menuItem.imageUrl,
              categoryId: menuItem.categoryId,
              quantity: 1,
              note,
            }],
          })
        }
      },

      removeItem: (menuItemId) => {
        const items = get().items
        const idx = items.findIndex(i => i.menuItemId === menuItemId)
        if (idx < 0) return
        if (items[idx].quantity <= 1) {
          set({ items: items.filter(i => i.menuItemId !== menuItemId) })
        } else {
          const updated = [...items]
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity - 1 }
          set({ items: updated })
        }
      },

      deleteItem: (menuItemId) =>
        set({ items: get().items.filter(i => i.menuItemId !== menuItemId) }),

      updateNote: (menuItemId, note) => {
        const updated = get().items.map(i =>
          i.menuItemId === menuItemId ? { ...i, note } : i
        )
        set({ items: updated })
      },

      clearCart: () => set({ items: [] }),

      totalItems: 0,
      subtotal: 0,
      tax: 0,
      total: 0,

      isInCart: (id) => get().items.some(i => i.menuItemId === id),
      getQuantity: (id) => get().items.find(i => i.menuItemId === id)?.quantity ?? 0,
    }),
    { name: 'menuqr-cart' }
  )
)
