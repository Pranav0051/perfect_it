import { getPayload } from 'payload'
import config from '@payload-config'
import { captured, confirmCaptured, orderPattern, signedWebhook } from '@/lib/workshop-payments'

export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret) return new Response(null, { status: 503 })
  const raw = await request.text()
  if (!signedWebhook(raw, request.headers.get('x-razorpay-signature'), secret)) return new Response(null, { status: 401 })
  try {
    const event = JSON.parse(raw)
    const payment = event?.payload?.payment?.entity
    const orderId = payment?.order_id
    if (event?.event !== 'payment.captured' || typeof orderId !== 'string' || !orderPattern.test(orderId) || !captured(payment, orderId)) return new Response(null, { status: 204 })
    const payload = await getPayload({ config })
    const { docs: [doc] } = await payload.find({
      collection: 'workshop-registrations', where: { orderId: { equals: orderId } },
      depth: 0, limit: 1, overrideAccess: true, select: { status: true },
    })
    if (doc) await confirmCaptured(payload, doc, payment.id)
    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 500 })
  }
}
