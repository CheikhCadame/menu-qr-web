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
    <div className="relative mx-4 my-2">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
