'use client'

import { ShoppingBag, TrendingUp, Users, Flame } from 'lucide-react'
import type { DailyStats } from '@/types'

const CARDS = [
  {
    key: 'orders',
    icon: ShoppingBag,
    label: 'Commandes',
    glow: '#3B82F6',
    border: 'rgba(59,130,246,0.25)',
    iconBg: 'rgba(59,130,246,0.15)',
    iconColor: '#60A5FA',
  },
  {
    key: 'revenue',
    icon: TrendingUp,
    label: 'Revenus',
    glow: '#10B981',
    border: 'rgba(16,185,129,0.25)',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#34D399',
  },
  {
    key: 'avg',
    icon: Users,
    label: 'Panier moy.',
    glow: '#8B5CF6',
    border: 'rgba(139,92,246,0.25)',
    iconBg: 'rgba(139,92,246,0.15)',
    iconColor: '#A78BFA',
  },
]

export function StatsCards({ stats }: { stats: DailyStats }) {
  const values = [
    String(stats.ordersCount),
    `${stats.revenue.toLocaleString('fr-SN')} F`,
    `${Math.round(stats.avgOrderValue).toLocaleString('fr-SN')} F`,
  ]

  return (
    <div className="px-4 py-4 space-y-3">
      <div className="grid grid-cols-3 gap-3">
        {CARDS.map((card, i) => {
          const Icon = card.icon
          return (
            <div
              key={card.key}
              className="relative rounded-2xl p-3 overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(16px)',
                border: `1px solid ${card.border}`,
              }}
            >
              {/* Glow blob */}
              <div
                className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl"
                style={{ background: card.glow, opacity: 0.25 }}
              />
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center mb-2"
                style={{ background: card.iconBg }}
              >
                <Icon size={14} style={{ color: card.iconColor }} />
              </div>
              <p className="text-base font-bold text-white leading-tight truncate">{values[i]}</p>
              <p className="text-[10px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                {card.label}
              </p>
            </div>
          )
        })}
      </div>

      {stats.topItems.length > 0 && (
        <div
          className="rounded-2xl p-4 relative overflow-hidden"
          style={{
            background: 'rgba(245,158,11,0.07)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(245,158,11,0.2)',
          }}
        >
          <div
            className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl"
            style={{ background: '#F59E0B', opacity: 0.18 }}
          />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.2)' }}>
              <Flame size={13} className="text-amber-400" />
            </div>
            <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">Top plats du jour</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {stats.topItems.slice(0, 5).map((item, i) => (
              <span
                key={item.name}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', color: '#FCD34D' }}
              >
                {i + 1}. {item.name}
                <span className="ml-1 opacity-60">×{item.count}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
