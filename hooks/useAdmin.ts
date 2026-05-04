'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import type { Order, DailyStats } from '@/types'
import { db } from '@/lib/firebase'
import { collection, onSnapshot } from 'firebase/firestore'

const ACTIVE = new Set(['pending', 'confirmed', 'preparing', 'ready'])

export function useAdmin(restaurantId: string) {
  const [allOrders, setAllOrders] = useState<Order[]>([])
  const [loading, setLoading]     = useState(true)
  const unsubRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!restaurantId) return
    setLoading(true)
    unsubRef.current = onSnapshot(
      collection(db, 'restaurants', restaurantId, 'orders'),
      (snap) => {
        const orders = snap.docs
          .map(d => ({ id: d.id, ...d.data() }) as Order)
          .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1))
        setAllOrders(orders)
        setLoading(false)
      },
      (error) => {
        console.error('useAdmin onSnapshot error:', error)
        setLoading(false)
      }
    )
    return () => { unsubRef.current?.() }
  }, [restaurantId])

  // Seulement les commandes en cours pour le board
  const orders = useMemo(() => allOrders.filter(o => ACTIVE.has(o.status)), [allOrders])

  // Stats calculées sur TOUTES les commandes (y compris servies)
  const stats = useMemo<DailyStats>(() => {
    const today = new Date().toISOString().split('T')[0]
    const counted = allOrders.filter(o => o.status !== 'cancelled')
    const revenue = counted.reduce((s, o) => s + o.total, 0)
    const itemCounts: Record<string, number> = {}
    counted.forEach(o => o.items.forEach(i => {
      itemCounts[i.name] = (itemCounts[i.name] ?? 0) + i.quantity
    }))
    const topItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))
    return {
      date: today,
      ordersCount: counted.length,
      revenue,
      avgOrderValue: counted.length ? revenue / counted.length : 0,
      topItems,
    }
  }, [allOrders])

  return { orders, stats, loading }
}
