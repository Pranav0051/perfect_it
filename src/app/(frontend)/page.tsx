import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { phone, whatsapp } from '@/lib/workshop'
import { WorkshopForm, WorkshopHeroImage } from './workshop-client'
import { Brand, Icon } from './workshop-icons'

export const metadata: Metadata = {
  title: '₹9 Coding Workshop | Modern Coding Academy',
  description: 'Explore coding and IT careers in a beginner-friendly, two-hour workshop by Modern Computer Institute, Islampur. Registration is only ₹9.',
  openGraph: { title: 'Start Coding for ₹9 | Modern Coding Academy', description: '2 hours. Practical coding exposure. Expert guidance.', images: ['/workshop-student.webp'] },
}

const getFAQs = unstable_cache(async () => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'workshop-faqs', overrideAccess: false, depth: 0, limit: 40, sort: '_order' })
  return docs.map(({ id, question, answer }) => ({ id, question, answer }))
}, ['workshop-faq-list'], { tags: ['workshop-faqs'] })

const frame = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8'
const cta = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-yellowx px-6 py-3.5 text-center text-sm font-extrabold tracking-wide text-ink shadow-[0_6px_25px_#ffd43b20] transition-colors hover:bg-[#ffe26e]'
const nav = [['Workshop Details', '#details'], ['What You Will Learn', '#learn'], ['Contact', '#contact']]
const features = [
  { icon: 'code', title: 'Understand Coding Basics', text: 'See how simple instructions come together to build real programs.' },
  { icon: 'layers', title: 'Explore Programming Languages', text: 'Compare popular languages and learn where each one is used.' },
  { icon: 'trend', title: 'Discover IT Career Paths', text: 'Get to know the roles and skills you can work towards in tech.' },
  { icon: 'users', title: 'Get Expert Guidance', text: 'Ask questions and figure out what to learn next with Amol Patil Sir.' },
] as const
const technologies = [
  ['C++', 'C / C++', 'Programming foundations', 'bg-[#e6efff] text-[#164dba]'],
  ['</>', 'HTML / CSS / JavaScript', 'Web development', 'bg-[#fff1e6] text-[#a34313]'],
  ['Py', 'Python', 'Versatile, readable code', 'bg-[#fff5ce] text-[#725000]'],
  ['Jv', 'Java', 'Object-oriented programming', 'bg-[#fcebf0] text-[#a52046]'],
  ['{ }', 'PHP / .NET', 'Backend development', 'bg-[#efeaff] text-[#5530a4]'],
  ['[ ]', 'Full Stack Development', 'Frontend meets backend', 'bg-[#e4f8f2] text-[#126353]'],
  ['▥', 'Data Analytics', 'Make sense of data', 'bg-[#e5f6ff] text-[#116186]'],
]
const audiences = ['BCS Students', 'BCA Students', 'BSc Students', 'Diploma Students', 'Engineering Students', 'Coding Beginners']
const focus = ['Coding Training', 'OJT', 'Internship', 'Final Year Projects', 'Technical Skill Development', 'Job Assistance']

function Book({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <a href="#register" className={`${cta} ${className}`}>{children}<Icon name="arrow" /></a>
}
function SectionTitle({ tag, title, copy }: { tag: string; title: string; copy?: string }) {
  return <div className="mx-auto mb-10 max-w-3xl text-center">
    <p className="mb-4 inline-flex rounded-full border border-[#d7e7ff] bg-[#edf5ff] px-3.5 py-1.5 font-mono text-xs font-bold tracking-[.12em] text-[#174cab]">{tag}</p>
    <h2 className="font-marathi text-[clamp(1.85rem,4vw,2.65rem)] leading-[1.27] font-extrabold tracking-[-.035em] text-ink">{title}</h2>
    {copy && <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slatecopy">{copy}</p>}
  </div>
}
export default async function HomePage() {
  let faqs: Awaited<ReturnType<typeof getFAQs>> = []
  try { faqs = await getFAQs() } catch (error) { console.error('Workshop FAQ read failed', error) }
  return (
    <>
      <header className="border-b border-white/10 bg-[#071426] text-white">
        <div className={`${frame} flex min-h-[74px] items-center justify-between gap-4`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {nav.map(([label, link]) => <a className="inline-flex min-h-11 items-center text-sm font-bold text-[#d2e0f4] transition-colors hover:text-cyanx" href={link} key={link}>{label}</a>)}
          </nav>
          <a href="#register" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#2865b4] bg-[#102746] px-3.5 text-sm font-extrabold whitespace-nowrap text-[#a9eaff] hover:bg-[#183760] sm:px-4">Register <span className="hidden sm:inline">–</span> ₹9 <Icon name="arrow" className="hidden sm:block" /></a>
        </div>
        <nav aria-label="Mobile navigation" className={`${frame} grid grid-cols-[1fr_1.25fr_auto] items-center gap-2 border-t border-white/10 text-sm font-bold text-[#d2e0f4] lg:hidden`}>
          {nav.map(([label, link]) => <a className="inline-flex min-h-11 items-center hover:text-cyanx" href={link} key={link}>{label}</a>)}
        </nav>
      </header>
      <main>
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_79%_41%,#0e3874_0%,#0a1b35_44%,#071426_76%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#7eaef412_1px,transparent_1px),linear-gradient(90deg,#7eaef412_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(90deg,transparent,black)]" />
          <div className={`${frame} grid items-center gap-11 pt-11 pb-13 sm:pt-16 sm:pb-16 lg:grid-cols-[1.04fr_1fr] lg:gap-15 lg:pt-[67px] lg:pb-[72px]`}>
            <div className="min-w-0">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#1f6496] bg-[#0c2a48] px-3.5 py-2 font-mono text-xs font-bold tracking-[.13em] text-[#86eeff]">
                <span className="size-2 rounded-full bg-cyanx shadow-[0_0_10px_#00e5ff]"/> 2-HOUR CODING WORKSHOP
              </div>
              <h1 lang="mr" className="font-marathi text-[clamp(2.42rem,5.15vw,4.25rem)] leading-[1.13] font-extrabold tracking-[-.045em]">
                <span className="block">Coding शिकण्याची</span>
                <span className="block">सुरुवात आता फक्त</span>
                <span className="block text-yellowx">₹9 मध्ये!</span>
              </h1>
              <p lang="mr" className="mt-4 max-w-[500px] font-marathi text-base leading-[1.75] font-medium text-[#c6d6ef] sm:text-[17px]">तुमच्या IT Career ची पहिली पायरी! Modern Coding Academy आयोजित करत आहे खास 2 तासांची Coding Workshop.</p>
              <div className="mt-6 max-w-[530px] rounded-2xl border border-[#2d517e] bg-[#0e223c]/95 p-4 shadow-[0_14px_45px_#0209184d] sm:p-5">
                <div className="mb-3.5 flex items-center gap-2 font-mono text-xs font-bold tracking-[.12em] text-yellowx"><Icon name="bolt" className="size-4" /> SPECIAL WORKSHOP OFFER</div>
                <div className="mb-4 grid grid-cols-[auto_1fr] items-center gap-3 sm:gap-6">
                  <div className="border-r border-[#314d70] pr-3 sm:pr-6">
                    <del className="block text-sm font-bold text-[#aebfda]">Regular Fee: ₹499</del>
                    <p className="flex items-baseline gap-2 whitespace-nowrap leading-none font-extrabold text-yellowx"><span className="text-sm tracking-wider">ONLY</span><span className="text-5xl tracking-tight sm:text-[58px]">₹9</span></p>
                  </div>
                  <ul className="space-y-1.5 text-sm leading-5 font-semibold text-[#e4eefc]">
                    {['2 Hours Practical Learning', 'Beginner Friendly', 'Expert Guidance'].map(item => <li key={item} className="flex items-start gap-1.5 sm:gap-2.5"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-cyanx" />{item}</li>)}
                  </ul>
                </div>
                <Book className="w-full">REGISTER NOW – ₹9 ONLY</Book>
                <p className="mt-2.5 flex items-center justify-center gap-2 text-center text-sm font-semibold text-[#c6d6ef]"><span className="size-1.5 rounded-full bg-yellowx"/>Limited Seats Available</p>
              </div>
            </div>
            <WorkshopHeroImage />
          </div>
        </section>

        <div className="border-y border-[#dbe9fb] bg-[#f0f6ff]">
          <div className={`${frame} grid grid-cols-2 py-3 lg:grid-cols-4 lg:py-5`}>
            {([
              ['clock', '2-Hour Workshop', 'Focused, hands-on session'],
              ['terminal', 'Practical Exposure', 'See how real code works'],
              ['users', 'Expert Guidance', 'With Amol Patil Sir'],
              ['bolt', 'Absolute Beginners', 'No experience needed'],
            ] as const).map(([icon, title, copy]) => <div key={title} className="flex items-start gap-2.5 px-1 py-3 sm:items-center sm:gap-3.5 sm:px-3 lg:border-r lg:border-[#d2e2f7] lg:last:border-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1edff] text-[#174cab] sm:size-11"><Icon name={icon} /></span>
              <div><p className="text-sm font-extrabold text-ink">{title}</p><p className="mt-1 text-sm leading-snug text-slatecopy">{copy}</p></div>
            </div>)}
          </div>
        </div>

        <section id="details" className={`${frame} py-16 sm:py-22`}>
          <SectionTitle tag="// WHY ATTEND" title="फक्त 2 तासांत Coding World ची ओळख करून घ्या!" copy="A practical introduction for students who want to try coding and see where it could take them." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon, title, text }) => <article key={title} className="rounded-2xl border border-[#dae6f5] bg-white p-5 shadow-[0_8px_25px_#0e377409] transition-colors hover:border-[#8bbaf9] sm:p-6">
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-[#eaf3ff] text-[#174cab]"><Icon name={icon} /></span>
              <h3 className="text-base font-extrabold text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-slatecopy">{text}</p>
            </article>)}
          </div>
        </section>

        <section id="learn" className="border-y border-[#e0eafb] bg-[#f6faff] py-16 sm:py-22">
          <div className={frame}>
            <SectionTitle tag="// TECH YOU’LL EXPLORE" title="What will you explore?" copy="Get a first look at these technologies and where they’re used. This is an introduction, not a set of complete courses." />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {technologies.map(([symbol, title, text, color]) => <article key={title} className="flex min-w-0 items-center gap-4 rounded-2xl border border-[#dce8f7] bg-white p-4 transition-colors hover:border-[#8bbaf9]">
                <span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-xl font-mono text-lg font-bold ${color}`}>{symbol}</span>
                <div><h3 className="text-base font-extrabold">{title}</h3><p className="mt-1 text-sm text-slatecopy">{text}</p></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className={`${frame} py-16 sm:py-22`}>
          <SectionTitle tag="// BUILT FOR STUDENTS" title="ही Workshop कोणासाठी आहे?" copy="तुम्ही कोणत्याही IT किंवा Computer Background मधून असाल, तर Coding आणि IT Career बद्दल जाणून घेण्यासाठी ही Workshop तुमच्यासाठी उपयुक्त आहे." />
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-3">
            {audiences.map(title => <div key={title} className="flex items-center gap-2.5 rounded-xl border border-[#dce8f7] bg-[#f7fbff] px-3 py-4 text-sm font-extrabold sm:px-4"><Icon name="cap" className="size-5 shrink-0 text-[#174cab]" />{title}</div>)}
          </div>
        </section>

        <section className="bg-[#f0f6ff] py-16 sm:py-22">
          <div className={`${frame} grid items-center gap-8 md:grid-cols-[.72fr_1fr] md:gap-13`}>
            <div className="relative grid min-h-64 place-items-center overflow-hidden rounded-3xl border border-[#94b8ea] bg-[radial-gradient(ellipse_at_center,#22518b,#091d3b_78%)] text-[#b3d9fa] sm:min-h-72">
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(#97caff21_1px,transparent_1px),linear-gradient(90deg,#97caff21_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse,black,transparent_80%)]" />
              <div className="relative text-center"><Icon name="user" className="mx-auto mb-3 size-22 rounded-2xl border border-[#6492c8] bg-[#103864] p-5" /><p className="text-sm font-bold">Instructor photo placeholder</p></div>
            </div>
            <div>
              <p className="mb-3 font-mono text-xs font-bold tracking-[.14em] text-[#174cab]">// MEET YOUR TRAINER</p>
              <h2 className="text-4xl leading-tight font-extrabold tracking-tight">Amol Patil Sir</h2>
              <p className="mt-2 text-lg font-bold text-[#174cab]">Modern Computer Institute</p>
              <p className="mt-3 max-w-lg leading-7 text-slatecopy">Get a clear introduction to coding and ask questions about what to learn next. The institute also focuses on:</p>
              <ul className="mt-5 grid gap-x-4 gap-y-2 sm:grid-cols-2">{focus.map(item => <li key={item} className="flex min-h-8 items-center gap-2 text-sm font-bold"><Icon name="check" className="size-4 shrink-0 text-[#174cab]" />{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className={`${frame} py-14 sm:py-18`}>
          <div className="isolate rounded-[26px] bg-[radial-gradient(ellipse_at_80%_30%,#15437b,#09213e_45%,#071426)] px-5 py-10 text-center text-white sm:px-10 sm:py-13">
            <p className="mb-3 font-mono text-xs font-bold tracking-[.14em] text-[#84efff]">// SPECIAL WORKSHOP OFFER</p>
            <h2 lang="mr" className="font-marathi text-[clamp(2rem,5vw,3.1rem)] leading-tight font-extrabold">इतकी मोठी संधी फक्त <span className="text-yellowx">₹9 मध्ये!</span></h2>
            <p className="mt-4 text-base font-bold text-[#d2e0f4]">2-Hour Coding Workshop <span aria-hidden>·</span> Registration Fee: ₹9 ONLY</p>
            <Book className="mt-6">BOOK MY SEAT NOW</Book>
            <p lang="mr" className="mt-4 font-marathi text-base text-[#d2e0f4]">तुमच्या Coding Journey ची सुरुवात आजच करा!</p>
          </div>
        </section>
        <section id="register" className="border-y border-[#dce8f7] bg-[#f6faff] py-16 sm:py-22">
          <div className={`${frame} grid items-start gap-8 lg:grid-cols-[.72fr_1fr] lg:gap-18`}>
            <div>
              <p className="mb-4 font-mono text-xs font-bold tracking-[.14em] text-[#174cab]">// REGISTER FOR THE WORKSHOP</p>
              <h2 lang="mr" className="max-w-xl font-marathi text-[clamp(2.1rem,5vw,3rem)] leading-tight font-extrabold tracking-tight">आजच तुमची Seat Reserve करा!</h2>
              <p className="mt-4 max-w-md leading-7 text-slatecopy">Enter your details, then pay ₹9 through Razorpay. Your seat is confirmed only after your payment is verified.</p>
              <div className="mt-6 flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#cbdff8] bg-white p-4 sm:p-5">
                <div><p className="text-sm font-extrabold">2-Hour Coding Workshop</p><p className="mt-1 text-sm text-slatecopy">Total registration fee</p></div>
                <strong className="text-4xl text-[#164dba]">₹9</strong>
              </div>
              <a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#174cab] underline underline-offset-4" href={whatsapp}><Icon name="chat" />Need help? WhatsApp us</a>
            </div>
            <WorkshopForm />
          </div>
        </section>

        <section className={`${frame} py-16 sm:py-22`}>
          <SectionTitle tag="// GOOD TO KNOW" title="Frequently asked questions" />
          <div className="mx-auto grid max-w-3xl gap-3">
            {faqs.map(({ id, question, answer }) => <details key={id} className="group rounded-xl border border-[#dae6f5] bg-white px-4 sm:px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-extrabold marker:content-none sm:text-base">{question}<Icon name="chevron" className="size-5 shrink-0 text-[#174cab] transition-transform group-open:rotate-180" /></summary>
              <p className="pb-4 text-base leading-7 text-slatecopy">{answer}</p>
            </details>)}
            {!faqs.length && <p className="text-center text-slatecopy">For workshop questions, <a className="font-bold text-[#174cab] underline" href={whatsapp}>message us on WhatsApp</a>.</p>}
          </div>
        </section>

        <section className="border-y border-[#28517b] bg-[radial-gradient(ellipse_at_top,#174179,#081a30_72%)] px-5 py-13 text-center text-white sm:py-17">
          <p className="mb-4 font-mono text-xs font-bold tracking-[.14em] text-[#84efff]">// START HERE</p>
          <h2 lang="mr" className="font-marathi text-[clamp(2rem,5vw,3rem)] leading-tight font-extrabold">तुमच्या IT Career ची सुरुवात आजच करा!</h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#d2e0f4]">2 Hours <span aria-hidden>·</span> Practical Exposure <span aria-hidden>·</span> Expert Guidance <span aria-hidden>·</span> Registration Just ₹9</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3"><Book>REGISTER NOW FOR ₹9</Book><a href={`tel:+91${phone}`} className="inline-flex min-h-13 items-center gap-2 rounded-xl border border-[#537397] px-5 text-sm font-extrabold hover:bg-white/10"><Icon name="phone" />{phone}</a></div>
        </section>
      </main>

      <footer id="contact" className="bg-ink pb-24 text-[#c7d7ee] lg:pb-0">
        <div className={`${frame} py-10`}>
          <div className="grid gap-7 md:grid-cols-[1fr_1fr_auto]">
            <div><Brand /><p className="mt-3 text-sm">An initiative by Modern Computer Institute.</p></div>
            <div><h2 className="text-sm font-extrabold text-white">Visit Modern Computer Institute</h2><address className="mt-2 max-w-sm text-sm leading-6 not-italic">1st–2nd Floor, Opposite Pushkar Mangal Karyalay, Stand Road, Islampur, District Sangli, Maharashtra.</address></div>
            <div className="flex flex-col items-start text-sm font-bold"><a className="inline-flex min-h-11 items-center gap-2 hover:text-white" href={`tel:+91${phone}`}><Icon name="phone" /> {phone}</a><a className="inline-flex min-h-11 items-center gap-2 hover:text-white" href={whatsapp}><Icon name="chat" /> WhatsApp support</a></div>
          </div>
          <div className="mt-6 grid gap-3 border-t border-[#314661] pt-5 text-sm md:grid-cols-2">
            <details id="privacy"><summary className="flex min-h-11 cursor-pointer items-center font-extrabold text-white">Privacy Policy <Icon name="chevron" className="ml-2 size-4" /></summary><p className="max-w-lg leading-6">We use the contact and education details you provide to manage your workshop registration and contact you about the session. Razorpay handles payment details. For questions or data requests, contact {phone}.</p></details>
            <details id="terms"><summary className="flex min-h-11 cursor-pointer items-center font-extrabold text-white">Terms, Payments &amp; Refunds <Icon name="chevron" className="ml-2 size-4" /></summary><p className="max-w-lg leading-6">The ₹9 fee covers this two-hour workshop only. Your seat is confirmed when Razorpay verifies a captured payment. Refund terms have not yet been published; please contact {phone} before paying to confirm the policy.</p></details>
          </div>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#335273] bg-ink/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden"><Book className="w-full">REGISTER NOW – ₹9</Book></div>
    </>
  )
}
