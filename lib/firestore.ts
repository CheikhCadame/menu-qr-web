import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc,
  query, where, orderBy, onSnapshot, serverTimestamp,
  Unsubscribe, limit,
} from 'firebase/firestore'
import { db } from './firebase'
import type {
  MenuItem, MenuCategory, Order, OrderStatus,
  RestaurantTable, Restaurant, DailyStats,
} from '@/types'
import { mockRestaurant, mockCategories, mockMenuItems } from './mock-data'

const USE_MOCK = !process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY === 'demo-api-key'

// ── Restaurant ──────────────────────────────────────────────────

export async function getRestaurant(slug: string): Promise<Restaurant | null> {
  if (USE_MOCK) return mockRestaurant

  try {
    const q = query(collection(db, 'restaurants'), where('slug', '==', slug))
    const snap = await getDocs(q)
    if (snap.empty) return mockRestaurant   // DB vide → démo
    const d = snap.docs[0]
    return { id: d.id, ...d.data() } as Restaurant
  } catch {
    return mockRestaurant
  }
}

// ── Menu ────────────────────────────────────────────────────────

export async function getMenuItems(restaurantId: string): Promise<MenuItem[]> {
  if (USE_MOCK) return mockMenuItems

  try {
    const snap = await getDocs(
      query(
        collection(db, 'restaurants', restaurantId, 'menu_items'),
        where('isAvailable', '==', true),
      )
    )
    if (snap.empty) return mockMenuItems   // DB vide → démo
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as MenuItem)
  } catch {
    return mockMenuItems
  }
}

export async function getCategories(restaurantId: string): Promise<MenuCategory[]> {
  if (USE_MOCK) return mockCategories

  try {
    const snap = await getDocs(
      query(
        collection(db, 'restaurants', restaurantId, 'categories'),
        orderBy('order'),
      )
    )
    if (snap.empty) return mockCategories   // DB vide → démo
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as MenuCategory)
  } catch {
    return mockCategories
  }
}

// ── Orders ──────────────────────────────────────────────────────

export async function createOrder(order: Omit<Order, 'id'>): Promise<string> {
  try {
    const ref = await addDoc(
      collection(db, 'restaurants', order.restaurantId, 'orders'),
      { ...order, createdAt: serverTimestamp() }
    )
    return ref.id
  } catch (e) {
    // Mode démo : retourner un ID simulé
    console.warn('Firebase createOrder fallback:', e)
    return `demo_${Date.now()}`
  }
}

export function watchOrder(
  restaurantId: string,
  orderId: string,
  callback: (order: Order | null) => void
): Unsubscribe {
  try {
    return onSnapshot(
      doc(db, 'restaurants', restaurantId, 'orders', orderId),
      (snap) => {
        if (!snap.exists()) { callback(null); return }
        callback({ id: snap.id, ...snap.data() } as Order)
      }
    )
  } catch {
    return () => {}
  }
}

export function watchActiveOrders(
  restaurantId: string,
  callback: (orders: Order[]) => void
): Unsubscribe {
  const ACTIVE = new Set(['pending', 'confirmed', 'preparing', 'ready'])
  return onSnapshot(
    collection(db, 'restaurants', restaurantId, 'orders'),
    (snap) => {
      const orders = snap.docs
        .map(d => ({ id: d.id, ...d.data() }) as Order)
        .filter(o => ACTIVE.has(o.status))
        .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1))
      callback(orders)
    },
    (error) => {
      console.error('watchActiveOrders error:', error)
      callback([])
    }
  )
}

export async function updateOrderStatus(
  restaurantId: string,
  orderId: string,
  status: OrderStatus
): Promise<void> {
  await updateDoc(
    doc(db, 'restaurants', restaurantId, 'orders', orderId),
    { status, updatedAt: serverTimestamp() }
  )
}

// ── Tables ──────────────────────────────────────────────────────

export async function getTables(restaurantId: string): Promise<RestaurantTable[]> {
  try {
    const snap = await getDocs(
      collection(db, 'restaurants', restaurantId, 'tables')
    )
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as RestaurantTable)
  } catch {
    return []
  }
}

export async function updateTableStatus(
  restaurantId: string,
  tableId: string,
  status: RestaurantTable['status']
): Promise<void> {
  await updateDoc(
    doc(db, 'restaurants', restaurantId, 'tables', tableId),
    { status }
  )
}

// ── Menu Admin ──────────────────────────────────────────────────

export async function toggleMenuItemAvailability(
  restaurantId: string,
  itemId: string,
  isAvailable: boolean
): Promise<void> {
  await updateDoc(
    doc(db, 'restaurants', restaurantId, 'menu_items', itemId),
    { isAvailable }
  )
}

// ── Analytics ───────────────────────────────────────────────────

export async function getDailyStats(restaurantId: string): Promise<DailyStats> {
  const today = new Date().toISOString().split('T')[0]
  try {
    const snap = await getDocs(
      query(
        collection(db, 'restaurants', restaurantId, 'orders'),
        where('status', 'in', ['delivered', 'ready', 'confirmed', 'preparing']),
        orderBy('createdAt', 'desc'),
        limit(100),
      )
    )
    const orders = snap.docs.map(d => d.data() as Order)
    const revenue = orders.reduce((s, o) => s + o.total, 0)
    const itemCounts: Record<string, number> = {}
    orders.forEach(o => o.items.forEach(i => {
      itemCounts[i.name] = (itemCounts[i.name] ?? 0) + i.quantity
    }))
    const topItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))

    return {
      date: today,
      ordersCount: orders.length,
      revenue,
      avgOrderValue: orders.length ? revenue / orders.length : 0,
      topItems,
    }
  } catch {
    return { date: today, ordersCount: 0, revenue: 0, avgOrderValue: 0, topItems: [] }
  }
}
