'use client'

import { use, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Utensils, RefreshCw, FlaskConical, LayoutGrid, QrCode } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAdmin } from '@/hooks/useAdmin'
import { getRestaurant } from '@/lib/firestore'
import { db } from '@/lib/firebase'
import { collection, getDocs, addDoc } from 'firebase/firestore'
import { StatsCards } from '@/components/admin/StatsCards'
import { LiveOrders } from '@/components/admin/LiveOrders'
import { QrGenerator } from '@/components/admin/QrGenerator'
import type { Restaurant } from '@/types'

const FOOD_IMGS = [
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=320&q=70',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=320&q=70',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=320&q=70',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=320&q=70',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=320&q=70',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=320&q=70',
  'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=320&q=70',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=320&q=70',
  'https://images.unsplash.com/photo-1559847844-5315695dadae?w=320&q=70',
  'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=320&q=70',
]

// slot width = 192px (w-44 176px + mr-4 16px)
const SLOT = 192
const STRIP_PX = FOOD_IMGS.length * SLOT

function FoodStrip({ reverse = false, opacity = 0.35 }: { reverse?: boolean; opacity?: number }) {
  const imgs = [...FOOD_IMGS, ...FOOD_IMGS]
  return (
    <div className="overflow-hidden w-full" style={{ opacity }}>
      <motion.div
        className="flex"
        style={{ width: imgs.length * SLOT }}
        animate={{ x: reverse ? [-STRIP_PX, 0] : [0, -STRIP_PX] }}
        transition={{ duration: reverse ? 45 : 35, repeat: Infinity, ease: 'linear' }}
      >
        {imgs.map((src, i) => (
          <div key={i} className="flex-shrink-0 mr-4">
            <img
              src={src}
              alt=""
              draggable={false}
              className="w-44 h-28 rounded-2xl object-cover select-none"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      {/* Base */}
      <div className="absolute inset-0 bg-[#06060F]" />

      {/* Food strips */}
      <div className="absolute top-20 left-0 right-0">
        <FoodStrip opacity={0.3} />
      </div>
      <div className="absolute top-60 left-0 right-0">
        <FoodStrip reverse opacity={0.18} />
      </div>
      <div className="absolute bottom-20 left-0 right-0">
        <FoodStrip opacity={0.2} />
      </div>

      {/* Dark veil */}
      <div className="absolute inset-0 bg-[#06060F]/80" />

      {/* Color orbs */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 480, height: 480, top: '5%', left: '0%', background: 'radial-gradient(circle, #F59E0B, #F97316)', opacity: 0.12 }}
        animate={{ x: [0, 100, -60, 0], y: [0, -80, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 360, height: 360, top: '50%', right: '5%', background: 'radial-gradient(circle, #8B5CF6, #EC4899)', opacity: 0.1 }}
        animate={{ x: [0, -80, 50, 0], y: [0, 80, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{ width: 280, height: 280, bottom: '10%', left: '35%', background: 'radial-gradient(circle, #10B981, #3B82F6)', opacity: 0.08 }}
        animate={{ x: [0, 60, -80, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, #F59E0B 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}

interface Props { params: Promise<{ restaurant: string }> }
type Tab = 'orders' | 'qr'

const DEMO_TABLES = Array.from({ length: 20 }, (_, i) => `table-${i + 1}`)

export default function AdminPage({ params }: Props) {
  const { restaurant: slug } = use(params)
  const [tab, setTab]               = useState<Tab>('orders')
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [fbStatus, setFbStatus]     = useState<'unknown' | 'ok' | 'error'>('unknown')

  useEffect(() => { getRestaurant(slug).then(setRestaurant) }, [slug])

  const restaurantId = restaurant?.id ?? 'demo_restaurant'
  const { orders, stats, loading } = useAdmin(restaurantId)

  const testFirebase = async () => {
    const tid = toast.loading('Test Firebase...')
    try {
      const ref = await addDoc(collection(db, 'restaurants', restaurantId, 'orders'), {
        tableId: 'table-test', tableNumber: 'TEST', restaurantId, restaurantSlug: slug,
        items: [{ menuItemId: 'test', name: 'Test plat', price: 1000, imageUrl: '', categoryId: '', quantity: 1, note: '' }],
        status: 'pending', paymentMethod: 'cash', subtotal: 1000, tax: 100, total: 1100,
        createdAt: new Date().toISOString(),
      })
      setFbStatus('ok')
      toast.success(`Firebase OK — ${ref.id.slice(-6).toUpperCase()}`, { id: tid })
    } catch (e) {
      setFbStatus('error')
      toast.error(`Erreur: ${String(e)}`, { id: tid })
    }
  }

  const refreshOrders = async () => {
    const tid = toast.loading('Lecture Firestore...')
    try {
      const snap = await getDocs(collection(db, 'restaurants', restaurantId, 'orders'))
      toast.success(`${snap.size} commande(s) dans Firebase`, { id: tid, duration: 6000 })
    } catch (e) {
      toast.error(`Erreur: ${String(e)}`, { id: tid })
    }
  }

  const dotColor = loading ? 'bg-yellow-400' : fbStatus === 'error' ? 'bg-red-400' : 'bg-emerald-400'
  const dotText  = loading ? 'Connexion...' : fbStatus === 'error' ? 'Erreur' : fbStatus === 'ok' ? 'Firebase OK' : `${orders.length} commandes`

  const TABS: [Tab, string, React.ElementType][] = [
    ['orders', 'Commandes', LayoutGrid],
    ['qr',     'QR Codes',  QrCode],
  ]

  return (
    <div className="min-h-dvh pb-10">
      <AnimatedBackground />

      {/* Header */}
      <header
        className="sticky top-0 z-20 px-4 py-4 border-b"
        style={{ background: 'rgba(6,6,15,0.88)', backdropFilter: 'blur(24px)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center border"
              style={{ background: 'rgba(245,158,11,0.15)', borderColor: 'rgba(245,158,11,0.3)' }}
            >
              <Utensils size={18} className="text-amber-400" />
            </div>
            <div>
              <h1 className="font-bold text-base text-white leading-tight">
                {restaurant?.name ?? 'Dashboard'}
              </h1>
              <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>Tableau de bord admin</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={refreshOrders}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}
            >
              <RefreshCw size={11} />
              Sync
            </button>
            <button
              onClick={testFirebase}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
              style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#F59E0B' }}
            >
              <FlaskConical size={11} />
              Test
            </button>
            <div className="flex items-center gap-1.5 pl-1">
              <div className={`w-2 h-2 rounded-full animate-pulse ${dotColor}`} />
              <span className="text-[11px] font-medium" style={{ color: 'rgba(255,255,255,0.45)' }}>{dotText}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-4">
          {TABS.map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={tab === id
                ? { background: '#F59E0B', color: '#0A0A0F', boxShadow: '0 4px 20px rgba(245,158,11,0.4)' }
                : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.07)' }
              }
            >
              <Icon size={14} />
              {label}
              {id === 'orders' && orders.length > 0 && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center"
                  style={tab === 'orders'
                    ? { background: 'rgba(0,0,0,0.2)', color: '#0A0A0F' }
                    : { background: '#F59E0B', color: '#0A0A0F' }
                  }
                >
                  {orders.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {tab === 'orders' && (
        <>
          {stats && <StatsCards stats={stats} />}
          <div className="px-4 pb-2 pt-1">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm text-white">
                Commandes actives
              </h2>
              {loading && <RefreshCw size={14} className="animate-spin text-amber-400" />}
            </div>
          </div>
          <LiveOrders orders={orders} restaurantId={restaurantId} />
        </>
      )}

      {tab === 'qr' && (
        <div className="mt-4">
          <QrGenerator restaurantSlug={slug} tables={DEMO_TABLES} />
        </div>
      )}
    </div>
  )
}
