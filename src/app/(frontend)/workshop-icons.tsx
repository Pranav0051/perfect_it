export const paths = {
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  check: 'm5 12 4 4L19 6',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8z',
  layers: 'm12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  trend: 'M3 19V5m0 14h18M7 15l5-5 3 3 6-7m-5 0h5v5',
  users: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m14-6a4 4 0 0 1 4 4v2M13 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zm3-3.3a3.5 3.5 0 0 1 0 6.6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  terminal: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5 3 3-3 3m6 0h4',
  cap: 'm2 10 10-5 10 5-10 5-10-5zm4 2v5c4 3 8 3 12 0v-5m4-2v6',
  chevron: 'm6 9 6 6 6-6',
  phone: 'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5z',
  chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.8L4 20l.8-4.7A9 9 0 0 1 4 11.5a8.5 8.5 0 1 1 17 0zM8 12h8m-8-3h5',
  user: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  lock: 'M7 10V7a5 5 0 0 1 10 0v3m-12 0h14a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a1 1 0 0 1 1-1zm7 5v2',
} as const

export function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
export function Brand() {
  return <a href="/" className="inline-flex min-h-11 min-w-0 items-center gap-2.5 text-white">
    <span className="grid size-10 shrink-0 place-items-center rounded-[11px] border border-[#2e81ed] bg-[#113565] text-[#7affff] shadow-[inset_0_0_10px_#2c88f455]"><Icon name="code" className="size-[22px]" /></span>
    <span className="leading-tight"><strong className="block text-sm font-extrabold sm:text-base">Modern Coding Academy</strong><span className="block pt-0.5 text-sm font-semibold text-[#a7bfdc]">Modern Computer Institute</span></span>
  </a>
}
