import { NextRequest, NextResponse } from 'next/server'
import { initCinetPayment } from '@/lib/cinetpay'
import type { PaymentMethod } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const { orderId, amount, payment, restaurantId } = await req.json() as {
      orderId: string
      amount: number
      payment: PaymentMethod
      restaurantId: string
    }

    if (!orderId || !amount) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const channel = payment === 'wave' ? 'WAVE_SN' : payment === 'orange_money' ? 'ORANGE_SN' : 'ALL'

    const result = await initCinetPayment({
      amount,
      orderId,
      description: `Commande MenuQR #${orderId.slice(-6).toUpperCase()}`,
      customerName: 'Client',
      channel,
    })

    return NextResponse.json(result)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
