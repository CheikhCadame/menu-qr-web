import { NextRequest, NextResponse } from 'next/server'
import { checkPaymentStatus } from '@/lib/cinetpay'
import { updateOrderStatus } from '@/lib/firestore'

// CinetPay appelle cette URL quand le paiement change
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const transactionId: string = body.cpm_trans_id ?? ''
    const metadata: string      = body.cpm_custom ?? '' // orderId stored in metadata
    const restaurantId: string  = body.cpm_site_id ?? ''

    if (!transactionId) return NextResponse.json({ ok: false }, { status: 400 })

    const status = await checkPaymentStatus(transactionId)

    if (status === 'accepted' && metadata) {
      // metadata = orderId
      await updateOrderStatus(restaurantId, metadata, 'confirmed')
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
