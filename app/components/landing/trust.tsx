"use client"

import { useRef, type ComponentType } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { BadgeCheck, CreditCard, Database, Fingerprint, KeyRound, PackageCheck, Server, Wallet } from "lucide-react"
import { useOnScreen, useSequence } from "./kit"
import { cn } from "@/app/lib/utils"

const statement =
  "We got tired of declined dollar cards and dodgy middlemen. So we're building SwiftVult the way a bank would: every Naira accounted for, every payment verified, and every failed order refunded."

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return <motion.span style={{ opacity }} className="inline-block whitespace-pre">{word} </motion.span>
}

function RevealStatement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const words = statement.split(" ")
  return (
    <p ref={ref} className="max-w-4xl font-display text-[clamp(28px,3.8vw,48px)] font-semibold leading-[1.12] tracking-[-0.035em]">
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

const nodes: { icon: ComponentType<{ className?: string }>; title: string; detail: string }[] = [
  { icon: Wallet, title: "You pay", detail: "₦2,150 by transfer" },
  { icon: BadgeCheck, title: "Paystack confirms", detail: "Signed webhook checked" },
  { icon: Database, title: "Wallet ledger", detail: "Locked, atomic debit" },
  { icon: Server, title: "Provider API", detail: "Order placed in ms" },
  { icon: PackageCheck, title: "Delivered", detail: "Code 482 913" },
]
const FLOW_STEPS = [900, 900, 900, 900, 2200] as const

function MoneyFlow() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const step = useSequence(FLOW_STEPS, on)
  return (
    <div ref={ref} className="relative rounded-[28px] bg-white/[0.03] p-5 ring-1 ring-white/10 sm:p-8">
      <div className="mb-6 flex items-center justify-between text-[12px] text-white/50">
        <span>How a ₦2,150 order moves</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--color-mint)]" />Live trace</span>
      </div>
      <ol className="flex flex-col gap-0 md:flex-row md:items-stretch">
        {nodes.map((n, i) => {
          const lit = step >= i
          return (
            <li key={n.title} className="flex flex-col md:flex-1 md:flex-row md:items-center">
              <motion.div
                animate={{
                  backgroundColor: lit ? (i === nodes.length - 1 ? "rgba(52,224,161,0.14)" : "rgba(108,99,255,0.16)") : "rgba(255,255,255,0.03)",
                  borderColor: lit ? (i === nodes.length - 1 ? "rgba(52,224,161,0.6)" : "rgba(169,180,255,0.5)") : "rgba(255,255,255,0.08)",
                }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-3 rounded-2xl border p-3 md:min-w-[150px] md:flex-col md:items-start md:p-4"
              >
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors", lit ? "bg-white text-[var(--color-ink)]" : "bg-white/10 text-white/60")}>
                  <n.icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[13px] font-semibold">{n.title}</p>
                  <p className="tabular text-[11.5px] text-white/55">{n.detail}</p>
                </div>
              </motion.div>
              {i < nodes.length - 1 && (
                <div className="relative mx-auto h-8 w-px bg-white/10 md:mx-0 md:h-px md:w-auto md:flex-1" aria-hidden="true">
                  {step === i && <span className="sv-flow-y absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--color-haze)] shadow-[0_0_12px_#A9B4FF] md:hidden" style={{ animationDuration: "0.9s" }} />}
                  {step === i && <span className="sv-flow-x absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--color-haze)] shadow-[0_0_12px_#A9B4FF] md:block" style={{ animationDuration: "0.9s" }} />}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const pillars = [
  { icon: Database, title: "Atomic wallet", body: "Every debit and credit runs inside one locked database transaction, so two orders can never spend the same Naira." },
  { icon: BadgeCheck, title: "Verified payments", body: "Your wallet is only credited after Paystack's signed webhook checks out. Fake payment alerts don't work here." },
  { icon: CreditCard, title: "No card details stored", body: "Card payments happen on Paystack's secure checkout. SwiftVult never sees or keeps your card number." },
  { icon: Fingerprint, title: "Locked-down accounts", body: "Sign-in is handled by Clerk, with two-factor authentication you can switch on in settings." },
]

const stack = ["Paystack", "PostgreSQL", "Next.js", "Clerk", "Vercel", "Supabase"]

/** Line drawing of a vault door: bolt ring, door, handle wheel. Decorative. */
function VaultDial({ className }: { className?: string }) {
  const bolts = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2)
  const spokes = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2)
  return (
    <svg viewBox="0 0 720 720" fill="none" aria-hidden="true" className={className}>
      <circle cx="360" cy="360" r="350" stroke="currentColor" strokeOpacity=".07" />
      <circle cx="360" cy="360" r="300" stroke="currentColor" strokeOpacity=".09" strokeWidth="2" />
      {bolts.map((a, i) => <circle key={i} cx={(360 + Math.cos(a) * 325).toFixed(2)} cy={(360 + Math.sin(a) * 325).toFixed(2)} r="5" fill="currentColor" fillOpacity=".08" />)}
      <circle cx="360" cy="360" r="150" stroke="currentColor" strokeOpacity=".09" strokeWidth="2" />
      {spokes.map((a, i) => <line key={i} x1="360" y1="360" x2={(360 + Math.cos(a) * 150).toFixed(2)} y2={(360 + Math.sin(a) * 150).toFixed(2)} stroke="currentColor" strokeOpacity=".09" strokeWidth="6" strokeLinecap="round" />)}
      <circle cx="360" cy="360" r="34" fill="#FF5B23" fillOpacity=".25" />
    </svg>
  )
}

export function Trust() {
  return (
    <section id="trust" className="sv-noise relative scroll-mt-20 overflow-hidden bg-[var(--color-night)] py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-60 -top-60 h-[760px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgba(108,99,255,0.35),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(255,91,35,0.18),transparent)]" />
      <VaultDial className="sv-spin-slow pointer-events-none absolute -right-[260px] top-24 hidden h-[720px] w-[720px] text-white lg:block" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-8 flex items-center gap-2 text-[13px] text-white/50"><KeyRound className="h-4 w-4" />Why you can trust us with your money</p>
        <RevealStatement />

        <div className="mt-16">
          <MoneyFlow />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-[24px] bg-white/[0.03] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6C63FF,#A9B4FF)]"><p.icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-[16px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-[13px] text-white/50">Built on infrastructure trusted by thousands of African businesses</p>
          <ul className="flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="rounded-full bg-white/[0.05] px-3.5 py-1.5 text-[13px] font-medium text-white/75 ring-1 ring-white/10">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
