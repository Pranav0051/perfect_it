import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import type { Payload } from 'payload'
import type { WorkshopRegistration } from '@/payload-types'
import { fee } from './workshop'

export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')
export const orderPattern = /^order_[a-zA-Z0-9]+$/
export const paymentPattern = /^pay_[a-zA-Z0-9]+$/
export const gatewayReady = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET && process.env.RAZORPAY_WEBHOOK_SECRET)
export async function razorpay(path: string, data?: object) {
  const basic = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64')
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: data ? 'POST' : 'GET', cache: 'no-store', signal: AbortSignal.timeout(10000),
    headers: { Authorization: `Basic ${basic}`, ...(data ? { 'Content-Type': 'application/json' } : {}) },
    ...(data ? { body: JSON.stringify(data) } : {}),
  })
  if (!response.ok) throw new Error('Razorpay API request failed')
  return response.json()
}
export function signedWebhook(raw: string, signature: string | null, secret: string) {
  return !!signature && /^[a-f0-9]{64}$/i.test(signature) && timingSafeEqual(
    createHmac('sha256', secret).update(raw).digest(), Buffer.from(signature, 'hex'),
  )
}
export function captured(payment: Record<string, unknown> | undefined, orderId: string) {
  return !!payment && typeof payment.id === 'string' && paymentPattern.test(payment.id) &&
    payment.order_id === orderId && payment.amount === fee.paise && payment.currency === fee.currency && payment.status === 'captured'
}
export async function confirmCaptured(payload: Payload, doc: WorkshopRegistration, paymentId: string) {
  if (doc.status === 'paid') return
  // Server-authorized update following a signed webhook or a direct Razorpay API read.
  await payload.update({
    collection: 'workshop-registrations', id: doc.id, depth: 0, overrideAccess: true,
    data: { status: 'paid', paymentId },
  })
}
