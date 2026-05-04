'use client'

import { useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { Download, QrCode } from 'lucide-react'

interface Props {
  restaurantSlug: string
  tables: string[]
}

export function QrGenerator({ restaurantSlug, tables }: Props) {
  const [selected, setSelected] = useState(tables[0] ?? 'table-1')
  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const url    = `${appUrl}/${restaurantSlug}/${selected}`

  const download = () => {
    const canvas = document.getElementById('qr-canvas') as HTMLCanvasElement
    if (!canvas) return
    const a   = document.createElement('a')
    a.href     = canvas.toDataURL('image/png')
    a.download = `qr-${restaurantSlug}-${selected}.png`
    a.click()
  }

  return (
    <div className="mx-4 rounded-3xl p-5 relative overflow-hidden"
         style={{
           background: 'rgba(255,255,255,0.04)',
           backdropFilter: 'blur(20px)',
           border: '1px solid rgba(255,255,255,0.08)',
         }}>

      {/* Glow */}
      <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl"
           style={{ background: '#F59E0B', opacity: 0.12 }} />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full blur-3xl"
           style={{ background: '#8B5CF6', opacity: 0.08 }} />

      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center"
             style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.25)' }}>
          <QrCode size={15} className="text-amber-400" />
        </div>
        <h3 className="font-bold text-sm text-white">Générer des QR codes</h3>
      </div>

      {/* Table selector */}
      <div className="flex gap-2 flex-wrap mb-5">
        {tables.map(t => (
          <button
            key={t}
            onClick={() => setSelected(t)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={selected === t
              ? { background: '#F59E0B', color: '#0A0A0F', boxShadow: '0 4px 12px rgba(245,158,11,0.4)' }
              : {
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.4)',
                }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* QR preview */}
      <div className="flex flex-col items-center gap-4">
        <div
          className="p-5 rounded-3xl relative"
          style={{
            background: 'rgba(255,255,255,0.97)',
            boxShadow: '0 0 0 1px rgba(245,158,11,0.4), 0 8px 40px rgba(245,158,11,0.2)',
          }}
        >
          <QRCodeCanvas
            id="qr-canvas"
            value={url}
            size={168}
            fgColor="#0A0A0F"
            bgColor="rgba(0,0,0,0)"
            level="M"
          />
        </div>

        <p
          className="text-[11px] break-all text-center max-w-[220px]"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          {url}
        </p>

        <button
          onClick={download}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all"
          style={{
            background: 'linear-gradient(135deg, #F59E0B, #F97316)',
            color: '#0A0A0F',
            boxShadow: '0 6px 20px rgba(245,158,11,0.4)',
          }}
        >
          <Download size={15} />
          Télécharger PNG
        </button>
      </div>
    </div>
  )
}
