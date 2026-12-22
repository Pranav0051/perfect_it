'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { courses, fee, mobilePattern, whatsapp } from '@/lib/workshop'
import { Icon } from './workshop-icons'

type Checkout = { key: string; orderId: string; token: string; amount: number; currency: string }
type RazorpayOptions = {
  key: string; order_id: string; amount: number; currency: string; name: string; description: string;
  prefill: { name: string; contact: string }; theme: { color: string };
  modal: { ondismiss: () => void }; handler: () => void;
}
declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void }
    fbq?: (method: 'track', event: string, payload?: object, options?: { eventID: string }) => void
  }
}
const tokenKey = 'mca_checkout_token'
const analyticsSent = new Set<string>()
function track(event: string, key?: string) {
  const id = key ? `${event}-${key}` : event
  if (!window.fbq || analyticsSent.has(id)) return
  try {
    if (key && sessionStorage.getItem(`mca-event:${id}`)) return
    window.fbq('track', event, event === 'PageView' ? undefined : { content_name: '2-Hour Coding Workshop', currency: fee.currency, value: fee.rupees }, key ? { eventID: id } : undefined)
    analyticsSent.add(id)
    if (key) sessionStorage.setItem(`mca-event:${id}`, '1')
  } catch { /* Tracking never blocks checkout. */ }
}
let gatewayScript: Promise<void> | undefined
function loadGateway() {
  if (window.Razorpay) return Promise.resolve()
  if (!gatewayScript) gatewayScript = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    const failed = () => { clearTimeout(timer); script.remove(); gatewayScript = undefined; reject(new Error('Checkout script unavailable.')) }
    const timer = window.setTimeout(failed, 10000)
    script.onerror = failed
    script.onload = () => { clearTimeout(timer); if (window.Razorpay) resolve(); else failed() }
    document.head.appendChild(script)
  })
  return gatewayScript
}

export function WorkshopHeroImage() {
  const [failed, setFailed] = useState(false)
  return <div className="relative mx-1 min-w-0 sm:mx-3 lg:mx-0 lg:mr-3">
    <div className="absolute -inset-2 rounded-[24px] border border-[#2770b755]" aria-hidden />
    <div className="relative aspect-[1.19] overflow-hidden rounded-[19px] border border-[#3979ba] bg-[#102d50] shadow-[0_15px_70px_#0209169c] sm:aspect-[1.15]">
      {failed
        ? <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,#1b4b85,#071426)] p-6 text-center text-[#b6eaff]"><Icon name="code" className="size-19" /><p className="text-base font-extrabold">Learn what real code looks like</p></div>
        : <Image src="/workshop-student.webp" alt="Student programming on a laptop in a blue-lit coding lab" fill preload sizes="(max-width: 640px) 92vw, (max-width: 1023px) 86vw, 550px" className="object-cover object-center" onError={() => setFailed(true)} />}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#041128dc] via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 hidden text-white sm:block sm:bottom-6 sm:left-6">
        <p className="flex items-center gap-2 font-mono text-xs font-bold tracking-[.11em] text-[#84efff]"><span className="size-2 rounded-full bg-cyanx" /> PRACTICAL LEARNING</p>
        <p className="mt-1 text-base font-extrabold">Your first step into tech.</p>
      </div>
    </div>
    <div aria-hidden className="absolute -top-4 right-2 flex size-12 items-center justify-center rounded-xl border border-[#3399cf] bg-[#0a294b] text-cyanx shadow-[0_6px_22px_#00173299] sm:-right-4 sm:size-14"><Icon name="code" className="size-7" /></div>
    <div aria-hidden className="absolute -right-2 bottom-3 rounded-xl border border-[#326591] bg-[#071830]/95 px-3.5 py-2.5 font-mono text-sm font-semibold shadow-[0_8px_26px_#00112699] sm:-right-4 sm:bottom-7 sm:p-4">
      <div className="mb-1.5 flex gap-1.5"><span className="size-1.5 rounded-full bg-[#ff8193]"/><span className="size-1.5 rounded-full bg-yellowx"/><span className="size-1.5 rounded-full bg-[#70e5b2]"/></div>
      <p className="text-[#93b5db]">// your first program</p>
      <p className="mt-1 text-[#a9f2ff]">print(<span className="text-yellowx">"Hello, World!"</span>)</p>
      <p className="mt-1 text-[#80e9bd]">› Hello, World!</p>
    </div>
  </div>
}

const fieldList = [
  { name: 'fullName', label: 'Full Name', placeholder: 'Enter your full name', autoComplete: 'name', maxLength: 100 },
  { name: 'mobile', label: 'Mobile Number', placeholder: '10-digit mobile number', autoComplete: 'tel-national', maxLength: 10 },
  { name: 'whatsapp', label: 'WhatsApp Number', placeholder: '10-digit WhatsApp number', autoComplete: 'off', maxLength: 10 },
  { name: 'college', label: 'College Name', placeholder: 'College name or Not applicable', autoComplete: 'organization', maxLength: 150 },
] as const
const inputClass = 'mt-2 min-h-12 w-full rounded-lg border border-[#c2d4eb] bg-[#f9fbff] px-3 py-2.5 text-base text-ink placeholder:text-[#526985] aria-invalid:border-[#a21c3b]';
export function WorkshopForm() {
  const [error, setError] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [hasCheckout, setHasCheckout] = useState(false)
  const previous = useRef<{ fingerprint: string; checkout: Checkout } | null>(null)
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setHasCheckout(Boolean(sessionStorage.getItem(tokenKey)))
    const send = () => { track('PageView'); track('ViewContent') }
    send()
    const timer = window.setInterval(send, 700)
    const cleanup = window.setTimeout(() => window.clearInterval(timer), 10000)
    return () => { window.clearInterval(timer); window.clearTimeout(cleanup) }
  }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const values = Object.fromEntries(Array.from(new FormData(event.currentTarget)).map(([key, value]) => [key, String(value).trim()]))
    const invalid: Record<string, string> = {}
    if (values.fullName.length < 2) invalid.fullName = 'Enter your full name.'
    if (!mobilePattern.test(values.mobile)) invalid.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!mobilePattern.test(values.whatsapp)) invalid.whatsapp = 'Enter a valid 10-digit Indian WhatsApp number.'
    if (values.college.length < 2) invalid.college = 'Enter your college name or Not applicable.'
    if (!courses.includes(values.course)) invalid.course = 'Select your course.'
    const showErrors = (next: Record<string, string>, message: string) => {
      setError(message); setFields(next)
      const first = Object.keys(next)[0]
      if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
    }
    if (Object.keys(invalid).length) return showErrors(invalid, 'Please check the highlighted fields.')
    setFields({})
    setError('')
    setBusy(true)
    try {
      const fingerprint = JSON.stringify(values)
      let checkout: Checkout
      if (previous.current?.fingerprint === fingerprint) {
        checkout = previous.current.checkout
      } else {
        const response = await fetch('/api/workshop/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: fingerprint })
        const result = await response.json()
        if (!response.ok) {
          showErrors(result.fields ?? {}, result.error ?? 'Checkout could not be opened.')
          setBusy(false)
          return
        }
        checkout = result
        previous.current = { fingerprint, checkout }
        sessionStorage.setItem(tokenKey, checkout.token)
        setHasCheckout(true)
        track('Lead', checkout.orderId)
      }
      await loadGateway()
      const razorpay = new window.Razorpay!({
        key: checkout.key, order_id: checkout.orderId, amount: checkout.amount, currency: checkout.currency,
        name: 'Modern Coding Academy', description: '2-Hour Coding Workshop',
        prefill: { name: values.fullName, contact: `+91${values.mobile}` }, theme: { color: '#164dba' },
        modal: { ondismiss: () => { setBusy(false); setError('Checkout was closed. If you paid, check your payment status before retrying.') } },
        handler: () => window.location.assign('/registration/confirmation'),
      })
      razorpay.open()
      track('InitiateCheckout', checkout.orderId)
    } catch {
      setBusy(false)
      setError('Could not load checkout. Please try again or contact us on WhatsApp.')
    }
  }
  return <form ref={form} onSubmit={submit} noValidate className="rounded-2xl border border-[#dce8f7] bg-white p-4 shadow-[0_10px_40px_#1038640d] sm:p-7">
    <div className="grid gap-4 sm:grid-cols-2">
      {fieldList.map(({ name, label, placeholder, autoComplete, maxLength }) => {
        const tel = name === 'mobile' || name === 'whatsapp'
        return <label key={name} className="block text-sm font-extrabold">{label}
          <input className={inputClass} name={name} type={tel ? 'tel' : 'text'} inputMode={tel ? 'numeric' : undefined} required maxLength={maxLength} autoComplete={autoComplete} placeholder={placeholder} aria-invalid={!!fields[name]} aria-describedby={fields[name] ? `error-${name}` : undefined} />
          {fields[name] && <span id={`error-${name}`} className="mt-1.5 block text-sm text-[#a21c3b]">{fields[name]}</span>}
        </label>
      })}
      <label className="block text-sm font-extrabold sm:col-span-2">Education / Course
        <select className={inputClass} name="course" required defaultValue="" aria-invalid={!!fields.course} aria-describedby={fields.course ? 'error-course' : undefined}>
          <option value="" disabled>Select your course</option>{courses.map(course => <option key={course}>{course}</option>)}
        </select>
        {fields.course && <span id="error-course" className="mt-1.5 block text-sm text-[#a21c3b]">{fields.course}</span>}
      </label>
    </div>
    <p className="mt-4 text-sm leading-6 text-slatecopy">By continuing, you agree to the <a href="#terms" className="font-bold text-[#174cab] underline">payment terms</a> and acknowledge the <a href="#privacy" className="font-bold text-[#174cab] underline">privacy policy</a>.</p>
    <button className="mt-4 inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#164dba] px-4 py-3 text-sm font-extrabold tracking-wide text-white hover:bg-[#103d96] disabled:cursor-wait disabled:bg-[#435b8b]" disabled={busy} type="submit"><Icon name="lock" />{busy ? 'OPENING CHECKOUT…' : 'PROCEED TO PAY ₹9'}</button>
    {error && <p role="alert" className="mt-3 rounded-lg bg-[#fff0f3] p-3 text-sm font-bold leading-6 text-[#8a1533]">{error}</p>}
    {hasCheckout && <a className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#174cab] underline" href="/registration/confirmation">Check payment status</a>}
    <p className="mt-3 text-center text-sm text-slatecopy">Payment handled by Razorpay</p>
  </form>
}

export function ConfirmationStatus() {
  const [state, setState] = useState<'checking' | 'missing' | 'pending' | 'paid' | 'error'>('checking')
  const [reference, setReference] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    track('PageView')
    const controller = new AbortController()
    let timer: number | undefined
    const token = sessionStorage.getItem(tokenKey)
    async function check(index: number) {
      if (!token) { setState('missing'); return }
      try {
        const response = await fetch('/api/workshop/status', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, refresh: index === 0 }), signal: controller.signal,
        })
        const result = await response.json()
        if (controller.signal.aborted) return
        if (response.status === 404) return setState('missing')
        if (!response.ok) return setState('error')
        if (result.status === 'paid' && result.reference) {
          setReference(result.reference); setState('paid'); track('Purchase', result.reference)
          return
        }
        setState('pending')
        if (index < 5) timer = window.setTimeout(() => void check(index + 1), 3500)
      } catch {
        if (!controller.signal.aborted) setState('error')
      }
    }
    void check(0)
    return () => { controller.abort(); if (timer !== undefined) window.clearTimeout(timer) }
  }, [attempt])
  const title = { checking: 'Checking your payment', missing: 'No checkout found', pending: 'Payment not confirmed yet', paid: 'Your seat is confirmed!', error: 'Payment check unavailable' }
  const copy = {
    checking: 'We’re checking with Razorpay. Please keep this page open.',
    missing: 'There’s no workshop checkout in this browser session. Return to the workshop or contact us if you already paid.',
    pending: 'We haven’t received confirmation yet. If you’ve already paid, do not pay again. Check the status or contact us for help.',
    paid: 'Your ₹9 payment was verified. Keep your registration ID handy and contact us on WhatsApp if you need workshop details.',
    error: 'We couldn’t check your payment just now. Try again or contact us for help.',
  }
  return <>
    <div aria-live="polite" aria-atomic="true">
      <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#eaf3ff] text-[#174cab]"><Icon name={state === 'paid' ? 'check' : 'clock'} className="size-7" /></span>
      <h1 className="text-3xl font-extrabold tracking-tight">{title[state]}</h1><p className="mt-3 leading-7 text-slatecopy">{copy[state]}</p>
      {state === 'paid' && <p className="mt-5 rounded-xl border border-[#d6e6ff] bg-[#edf5ff] p-4 text-sm font-bold">Registration ID <strong className="mt-1 block break-all font-mono text-base text-[#174cab]">{reference}</strong></p>}
    </div>
    {(state === 'pending' || state === 'error') && <button type="button" className="mt-5 min-h-11 cursor-pointer rounded-lg bg-[#164dba] px-4 text-sm font-extrabold text-white" onClick={() => { setState('checking'); setAttempt(value => value + 1) }}>Check payment status</button>}
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <a className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#bfd4ef] px-4 text-sm font-extrabold text-[#174cab]" href={whatsapp}><Icon name="chat" />WhatsApp support</a>
      <a className="inline-flex min-h-11 items-center px-3 text-sm font-extrabold text-[#174cab] underline" href="/">Back to workshop</a>
    </div>
  </>
}
