import type { PaymentInitResult, PaymentStatus } from '@/types'

const API_KEY = process.env.CINETPAY_API_KEY ?? 'YOUR_API_KEY'
const SITE_ID = process.env.CINETPAY_SITE_ID ?? 'YOUR_SITE_ID'
const BASE_URL = 'https://api-checkout.cinetpay.com/v2/payment'

const NOTIFY_URL = process.env.NEXT_PUBLIC_APP_URL
  ? `${process.env.NEXT_PUBLIC_APP_URL}/api/cinetpay/notify`
  : 'https://votre-domaine.vercel.app/api/cinetpay/notify'

const RETURN_URL = process.env.NEXT_PUBLIC_APP_URL
  ? `${process.env.NEXT_PUBLIC_APP_URL}/api/cinetpay/return`
  : 'https://votre-domaine.vercel.app/api/cinetpay/return'

export async function initCinetPayment({
  amount,
  orderId,
  description,
  customerName,
  customerPhone,
  channel = 'ALL',
}: {
  amount: number
  orderId: string
  description: string
  customerName: string
  customerPhone?: string
  channel?: 'WAVE_SN' | 'ORANGE_SN' | 'ALL'
}): Promise<PaymentInitResult> {
  const transactionId = `MQR_${orderId}_${Date.now().toString(36)}`

  try {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apikey: API_KEY,
        site_id: SITE_ID,
        transaction_id: transactionId,
        amount: Math.round(amount),
        currency: 'XOF',
        description,
        return_url: RETURN_URL,
        notify_url: NOTIFY_URL,
        channels: channel,
        lang: 'fr',
        customer_name: customerName,
        ...(customerPhone && { customer_phone_number: customerPhone }),
        metadata: orderId,
      }),
    })

    const data = await res.json()

    if (data.code === '201') {
      return {
        success: true,
        paymentUrl: data.data?.payment_url,
        transactionId,
        message: 'OK',
      }
    }

    return { success: false, message: data.message ?? `Erreur ${data.code}` }
  } catch (e) {
    return { success: false, message: String(e) }
  }
}

export async function checkPaymentStatus(transactionId: string): Promise<PaymentStatus> {
  try {
    const res = await fetch('https://api-checkout.cinetpay.com/v2/payment/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apikey: API_KEY, site_id: SITE_ID, transaction_id: transactionId }),
    })
    const data = await res.json()
    const status = data.data?.status as string
    if (status === 'ACCEPTED')  return 'accepted'
    if (status === 'REFUSED')   return 'refused'
    if (status === 'CANCELLED') return 'cancelled'
    return 'pending'
  } catch {
    return 'error'
  }
}
