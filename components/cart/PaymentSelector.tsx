'use client'

import type { PaymentMethod } from '@/types'

const METHODS: { id: PaymentMethod; label: string; icon: string; available: boolean }[] = [
  { id: 'wave',         label: 'Wave',        icon: '🌊', available: true },
  { id: 'orange_money', label: 'Orange Money', icon: '🟠', available: true },
  { id: 'cash',         label: 'Cash',         icon: '💵', available: true },
  { id: 'card',         label: 'Carte',        icon: '💳', available: false },
]

interface Props {
  selected: PaymentMethod
  onChange: (m: PaymentMethod) => void
  lang: 'fr' | 'wo'
}

export function PaymentSelector({ selected, onChange, lang }: Props) {
  const title = lang === 'wo' ? 'Yor xalis ak:' : 'Payer avec :'
  return (
    <div className="mt-4 mb-2">
      <p className="text-xs font-semibold mb-2.5 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.35)' }}>
        {title}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {METHODS.filter(m => m.available).map(method => (
          <button
            key={method.id}
            onClick={() => onChange(method.id)}
            className="flex flex-col items-center gap-1.5 px-2 py-3 rounded-2xl text-xs font-semibold transition-all"
            style={selected === method.id
              ? {
                  background: 'rgba(245,158,11,0.15)',
                  border: '1px solid rgba(245,158,11,0.4)',
                  color: '#F59E0B',
                  boxShadow: '0 4px 16px rgba(245,158,11,0.15)',
                }
              : {
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.45)',
                }
            }
          >
            <span className="text-xl">{method.icon}</span>
            <span>{method.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
