const TAG_CONFIG: Record<string, { label: string; color: string }> = {
  halal:  { label: 'Halal',  color: 'bg-green-100 text-green-800' },
  vegan:  { label: 'Vegan',  color: 'bg-emerald-100 text-emerald-800' },
  spicy:  { label: '🌶️ Épicé', color: 'bg-red-100 text-red-800' },
}

export function TagBadge({ tag }: { tag: string }) {
  const cfg = TAG_CONFIG[tag]
  if (!cfg) return null
  return (
    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function AllergenList({ allergens }: { allergens: string[] }) {
  if (!allergens.length) return null
  return (
    <p className="text-[11px] text-[var(--color-text-muted)] mt-1">
      ⚠️ {allergens.join(', ')}
    </p>
  )
}
