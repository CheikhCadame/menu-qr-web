'use client'

import { useState, useEffect, useMemo } from 'react'
import type { MenuItem, MenuCategory } from '@/types'
import { getMenuItems, getCategories } from '@/lib/firestore'

export function useMenu(restaurantId: string) {
  const [items, setItems]             = useState<MenuItem[]>([])
  const [categories, setCategories]   = useState<MenuCategory[]>([])
  const [loading, setLoading]         = useState(true)
  const [search, setSearch]           = useState('')
  const [activeCategory, setCategory] = useState<string>('all')

  useEffect(() => {
    if (!restaurantId) return
    setLoading(true)
    Promise.all([getMenuItems(restaurantId), getCategories(restaurantId)]).then(
      ([menuItems, cats]) => {
        setItems(menuItems)
        setCategories(cats)
        setLoading(false)
      }
    )
  }, [restaurantId])

  const filtered = useMemo(() => {
    let result = items.filter(i => i.isAvailable)
    if (activeCategory !== 'all') {
      result = result.filter(i => i.categoryId === activeCategory)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        i => i.name.toLowerCase().includes(q) ||
             i.nameWolof?.toLowerCase().includes(q) ||
             i.description.toLowerCase().includes(q)
      )
    }
    return result
  }, [items, activeCategory, search])

  const popular = useMemo(() => items.filter(i => i.isPopular && i.isAvailable), [items])

  return { items: filtered, categories, popular, loading, search, setSearch, activeCategory, setCategory }
}
