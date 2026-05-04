const TAG_CONFIG: Record<string, { label: string; bg: string; color: string }> = {
  halal:  { label: 'Halal',    bg: 'rgba(16,185,129,0.15)',  color: '#34D399' },
  vegan:  { label: 'Vegan',    bg: 'rgba(52,211,153,0.15)',  color: '#6EE7B7' },
  spicy:  { label: '🌶️ Épicé', bg: 'rgba(239,68,68,0.15)',   color: '#F87171' },
}

export function TagBadge({ tag }: { tag: string }) {
  const cfg = TAG_CONFIG[tag]
  if (!cfg) return null
  return (
    <span
      className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {cfg.label}
    </span>
  )
}

export function AllergenList({ allergens }: { allergens: string[] }) {
  if (!allergens.length) return null
  return (
    <p className="text-[11px] mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
      ⚠️ {allergens.join(', ')}
    </p>
  )
}
