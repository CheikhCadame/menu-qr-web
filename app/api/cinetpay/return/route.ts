import { NextRequest, NextResponse } from 'next/server'

// CinetPay redirige le client ici après paiement
export function GET(req: NextRequest) {
  const url    = new URL(req.url)
  const status = url.searchParams.get('status') ?? 'UNKNOWN'
  const txId   = url.searchParams.get('transaction_id') ?? ''
  const orderId = txId.match(/MQR_([^_]+)/)?.[1] ?? ''

  // Rediriger vers la page de suivi de commande
  // L'URL exacte nécessiterait le slug du restaurant — stocké dans metadata CinetPay
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? ''

  if (status === 'ACCEPTED' && orderId) {
    return NextResponse.redirect(`${appUrl}/le-baobab/order/${orderId}`)
  }

  return NextResponse.redirect(`${appUrl}/?payment=${status.toLowerCase()}`)
}
