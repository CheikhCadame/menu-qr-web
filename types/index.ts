// ── Menu ────────────────────────────────────────────────────────

export interface MenuItem {
  id: string
  name: string
  nameWolof: string
  description: string
  price: number
  categoryId: string
  imageUrl: string
  allergens: string[]
  isAvailable: boolean
  isPopular: boolean
  preparationMinutes: number
  discountPercent?: number
  tags?: string[]           // 'vegan', 'spicy', 'halal'...
  relatedItems?: string[]   // IDs pour "souvent commandé ensemble"
}

export interface MenuCategory {
  id: string
  name: string
  nameWolof: string
  icon: string
  order: number
  description?: string
}

// ── Cart ────────────────────────────────────────────────────────

export interface CartItem {
  menuItemId: string
  name: string
  price: number
  imageUrl: string
  categoryId: string
  quantity: number
  note: string
}

// ── Order ───────────────────────────────────────────────────────

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'delivered'
  | 'cancelled'

export type PaymentMethod = 'cash' | 'wave' | 'orange_money' | 'card'

export interface Order {
  id: string
  tableId: string
  tableNumber: string
  restaurantId: string
  restaurantSlug: string
  items: CartItem[]
  status: OrderStatus
  paymentMethod: PaymentMethod
  subtotal: number
  tax: number
  total: number
  customerNote?: string
  customerName?: string
  splitCount?: number       // nb de personnes pour partager l'addition
  paymentTransactionId?: string
  createdAt: string         // ISO string
  updatedAt?: string
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, { fr: string; wo: string; color: string }> = {
  pending:   { fr: 'En attente',      wo: 'Dëkkël',      color: '#F59E0B' },
  confirmed: { fr: 'Confirmée',       wo: 'Wópp na',     color: '#3B82F6' },
  preparing: { fr: 'En préparation',  wo: 'Def nañu ko', color: '#8B5CF6' },
  ready:     { fr: 'Prête !',         wo: 'Mën na jël',  color: '#22C55E' },
  delivered: { fr: 'Servie',          wo: 'Yónnee na',   color: '#6B7280' },
  cancelled: { fr: 'Annulée',         wo: 'Jaaxal na',   color: '#EF4444' },
}

// ── Table ───────────────────────────────────────────────────────

export type TableStatus = 'free' | 'occupied' | 'reserved'

export interface RestaurantTable {
  id: string
  number: string
  restaurantId: string
  isActive: boolean
  qrTimestamp: number
  status: TableStatus
  currentOrderId?: string
}

// ── Restaurant ──────────────────────────────────────────────────

export interface Restaurant {
  id: string
  slug: string              // URL-friendly: "le-baobab"
  name: string
  logoUrl?: string
  coverUrl?: string
  address?: string
  phone?: string
  googleReviewUrl?: string  // redirect après paiement (Sunday feature)
  primaryColor: string      // hex
  accentColor: string
  isOpen: boolean
  currency: string          // 'FCFA'
  taxRate: number           // 0.10
  cinetpayApiKey?: string
  cinetpaySiteId?: string
  instagramUrl?: string
  whatsappNumber?: string
}

// ── Payment ─────────────────────────────────────────────────────

export interface PaymentInitResult {
  success: boolean
  paymentUrl?: string
  transactionId?: string
  message: string
}

export type PaymentStatus = 'pending' | 'accepted' | 'refused' | 'cancelled' | 'error'

// ── Analytics ───────────────────────────────────────────────────

export interface DailyStats {
  date: string
  ordersCount: number
  revenue: number
  avgOrderValue: number
  topItems: { name: string; count: number }[]
}
