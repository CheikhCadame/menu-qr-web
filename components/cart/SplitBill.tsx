'use client'

import { Users } from 'lucide-react'

interface Props {
  total: number
  splitCount: number
  onChange: (n: number) => void
  lang: 'fr' | 'wo'
}

export function SplitBill({ total, splitCount, onChange, lang }: Props) {
  const label  = lang === 'wo' ? 'Sépp addition bi' : 'Partager l\'addition'
  const perPerson = Math.ceil(total / splitCount)

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-3">
      <div className="flex items-center gap-2 mb-2">
        <Users size={16} className="text-amber-600" />
        <p className="text-sm font-semibold text-amber-800">{label}</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {[1, 2, 3, 4, 5, 6].map(n => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={`w-8 h-8 rounded-full text-sm font-bold transition-colors ${
                splitCount === n
                  ? 'bg-amber-500 text-white'
                  : 'bg-white border border-amber-300 text-amber-700'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      {splitCount > 1 && (
        <p className="text-xs text-amber-700 mt-2 font-medium">
          {perPerson.toLocaleString('fr-SN')} FCFA / personne
        </p>
      )}
    </div>
  )
}
