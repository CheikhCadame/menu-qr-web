'use client'

import { Search, X } from 'lucide-react'

interface Props {
  value: string
  onChange: (v: string) => void
  lang: 'fr' | 'wo'
}

export function SearchBar({ value, onChange, lang }: Props) {
  const placeholder = lang === 'wo' ? 'Seet...' : 'Rechercher un plat...'
  return (
    <div className="relative mx-4 my-3">
      <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(255,255,255,0.3)' }} />
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2.5 rounded-2xl text-sm text-white placeholder-white/30 focus:outline-none transition-all"
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: value ? '1px solid rgba(245,158,11,0.5)' : '1px solid rgba(255,255,255,0.09)',
          backdropFilter: 'blur(12px)',
        }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
