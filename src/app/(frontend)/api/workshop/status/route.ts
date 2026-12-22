import { getPayload } from 'payload'
import config from '@payload-config'
import { captured, confirmCaptured, gatewayReady, hashToken, orderPattern, razorpay } from '@/lib/workshop-payments'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (typeof body?.token !== 'string' || !/^[a-f0-9]{64}$/.test(body.token)) return Response.json({ error: 'Registration not found.' }, { status: 404 })
  try {
    const payload = await getPayload({ config })
    // The unguessable confirmation token authorizes only this minimal status response.
    const { docs: [doc] } = await payload.find({
      collection: 'workshop-registrations', where: { tokenHash: { equals: hashToken(body.token) } },
      depth: 0, limit: 1, overrideAccess: true, select: { reference: true, orderId: true, status: true },
    })
    if (!doc?.reference) return Response.json({ error: 'Registration not found.' }, { status: 404 })
    let paid = doc.status === 'paid'
    if (!paid && Boolean(body.refresh) && doc.orderId && orderPattern.test(doc.orderId) && gatewayReady()) {
      const orderId = doc.orderId
      const payments = await razorpay(`orders/${orderId}/payments`)
      const payment = Array.isArray(payments.items) && payments.items.find(item => captured(item, orderId))
      if (payment) {
        await confirmCaptured(payload, doc, payment.id)
        paid = true
      }
    }
    return Response.json({ status: paid ? 'paid' : 'pending', ...(paid ? { reference: doc.reference } : {}) }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ error: 'Payment verification is temporarily unavailable.' }, { status: 503 })
  }
}
