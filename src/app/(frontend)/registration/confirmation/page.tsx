import type { Metadata } from 'next'
import { Brand } from '../../workshop-icons'
import { ConfirmationStatus } from '../../workshop-client'

export const metadata: Metadata = { title: 'Registration Status | Modern Coding Academy', robots: { index: false, follow: false } }

export default function ConfirmationPage() {
  return <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#164174,#071426_65%)] px-5 py-8 sm:py-12">
    <div className="mx-auto max-w-xl"><Brand />
      <div className="mt-8 rounded-3xl border border-[#bcd5f7] bg-white p-5 text-center shadow-[0_15px_50px_#0005] sm:p-9">
        <p className="mb-5 font-mono text-xs font-bold tracking-[.12em] text-[#174cab]">// 2-HOUR CODING WORKSHOP</p>
        <ConfirmationStatus />
      </div>
    </div>
  </main>
}
