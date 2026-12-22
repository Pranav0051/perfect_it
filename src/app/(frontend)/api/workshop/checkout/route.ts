import { randomBytes } from 'node:crypto'
import { getPayload } from 'payload'
import config from '@payload-config'
import { courses, fee, mobilePattern } from '@/lib/workshop'
import { gatewayReady, hashToken, orderPattern, razorpay } from '@/lib/workshop-payments'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const read = (field: string) => typeof body?.[field] === 'string' ? body[field].trim() as string : ''
  const data = { fullName: read('fullName'), mobile: read('mobile'), whatsapp: read('whatsapp'), college: read('college'), course: read('course') }
  const fields: Record<string, string> = {}
  if (data.fullName.length < 2 || data.fullName.length > 100) fields.fullName = 'Enter your full name (2–100 characters).'
  if (data.college.length < 2 || data.college.length > 150) fields.college = 'Enter your college name (2–150 characters), or enter Not applicable.'
  if (!mobilePattern.test(data.mobile)) fields.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (!mobilePattern.test(data.whatsapp)) fields.whatsapp = 'Enter a valid 10-digit Indian WhatsApp number.'
  if (!courses.includes(data.course)) fields.course = 'Select your course.'
  if (Object.keys(fields).length) return Response.json({ error: 'Please check the highlighted fields.', fields }, { status: 400 })
  if (!gatewayReady()) return Response.json({ error: 'Online payments are not available yet. Please contact us on WhatsApp for workshop details. No registration was created or money taken.' }, { status: 503 })
  try {
    const payload = await getPayload({ config })
    const reference = `MCA-${randomBytes(10).toString('hex').toUpperCase()}`
    const token = randomBytes(32).toString('hex')
    const order = await razorpay('orders', { amount: fee.paise, currency: fee.currency, receipt: reference })
    if (!orderPattern.test(order.id) || order.amount !== fee.paise || order.currency !== fee.currency) throw new Error('Unexpected Razorpay order')
    await payload.create({
      collection: 'workshop-registrations', depth: 0, overrideAccess: false, data,
      context: { checkout: true, reference, tokenHash: hashToken(token), orderId: order.id },
    })
    return Response.json({ key: process.env.RAZORPAY_KEY_ID, orderId: order.id, token, amount: fee.paise, currency: fee.currency }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ error: 'We could not open checkout. No payment was taken. Please try again or contact us on WhatsApp.' }, { status: 502 })
  }
}
