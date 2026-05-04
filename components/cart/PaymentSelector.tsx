'use client'

import type { PaymentMethod } from '@/types'

const METHODS: { id: PaymentMethod; label: string; icon: string; available: boolean }[] = [
  { id: 'wave',         label: 'Wave',         icon: '🌊', available: true },
  { id: 'orange_money', label: 'Orange Money',  icon: '🟠', available: true },
  { id: 'cash',         label: 'Cash',          icon: '💵', available: true },
  { id: 'card',         label: 'Carte',         icon: '💳', available: false },
]

interface Props {
  selected: PaymentMethod
  onChange: (m: PaymentMethod) => void
  lang: 'fr' | 'wo'
}

export function PaymentSelector({ selected, onChange, lang }: Props) {
  const title = lang === 'wo' ? 'Yor xalis ak:' : 'Payer avec :'
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold mb-2">{title}</p>
      <div className="grid grid-cols-2 gap-2">
        {METHODS.filter(m => m.available).map(method => (
          <button
            key={method.id}
            onClick={() => onChange(method.id)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              selected === method.id
                ? 'border-[var(--color-primary)] bg-amber-50 text-[var(--color-primary-dark)]'
                : 'border-[var(--color-border)] bg-white text-[var(--color-text)]'
            }`}
          >
            <span className="text-xl">{method.icon}</span>
            <span>{method.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
