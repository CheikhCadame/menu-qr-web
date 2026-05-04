'use client'

import { useState, useEffect, useRef } from 'react'
import type { Order } from '@/types'
import { watchOrder } from '@/lib/firestore'

export function useOrder(restaurantId: string, orderId: string | null) {
  const [order, setOrder]   = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const unsubRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!orderId || !restaurantId) { setOrder(null); return }
    setLoading(true)
    unsubRef.current = watchOrder(restaurantId, orderId, (o) => {
      setOrder(o)
      setLoading(false)
    })
    return () => { unsubRef.current?.() }
  }, [restaurantId, orderId])

  return { order, loading }
}
