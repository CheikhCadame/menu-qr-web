'use client'

import { Users } from 'lucide-react'

interface Props {
  total: number
  splitCount: number
  onChange: (n: number) => void
  lang: 'fr' | 'wo'
}

export function SplitBill({ total, splitCount, onChange, lang }: Props) {
  const label     = lang === 'wo' ? 'Sépp addition bi' : "Partager l'addition"
  const perPerson = Math.ceil(total / splitCount)

  return (
    <div className="rounded-2xl p-3.5 mt-3" style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.18)' }}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
          <Users size={13} className="text-amber-400" />
        </div>
        <p className="text-sm font-semibold text-amber-300">{label}</p>
      </div>
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5, 6].map(n => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className="w-8 h-8 rounded-full text-sm font-bold transition-all"
            style={splitCount === n
              ? { background: '#F59E0B', color: '#06060F', boxShadow: '0 4px 12px rgba(245,158,11,0.4)' }
              : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(245,158,11,0.2)', color: 'rgba(255,255,255,0.5)' }
            }
          >
            {n}
          </button>
        ))}
      </div>
      {splitCount > 1 && (
        <p className="text-xs mt-2.5 font-semibold" style={{ color: '#FCD34D' }}>
          {perPerson.toLocaleString('fr-SN')} FCFA / personne
        </p>
      )}
    </div>
  )
}
