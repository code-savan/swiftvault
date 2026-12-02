"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDownLeft, Check, Copy, Lock, RotateCcw, Users } from "lucide-react"
import { OtpDemo } from "./otp-demo"
import { CountUp, useOnScreen, useSequence } from "./kit"
import { cn } from "@/app/lib/utils"

function Card({ title, body, children, className, dark }: { title: string; body: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] p-6 sm:p-7",
        dark ? "bg-[var(--color-night)] text-white" : "bg-white text-[var(--color-ink)] shadow-[0_1px_0_rgba(20,22,63,0.04),0_20px_50px_-30px_rgba(20,22,63,0.25)] ring-1 ring-[var(--color-ink)]/[0.06]",
        className
      )}
    >
      <div className="relative z-10">
        <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.03em]">{title}</h3>
        <p className={cn("mt-2 max-w-sm text-[14px] leading-relaxed", dark ? "text-white/60" : "text-[var(--color-ink)]/60")}>{body}</p>
      </div>
      <div className="relative mt-6 flex flex-1 items-end">{children}</div>
    </article>
  )
}

/* Bank transfer funding */
const TRANSFER_STEPS = [1600, 2600] as const
function TransferVisual() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const step = useSequence(TRANSFER_STEPS, on)
  const [count, setCount] = useState(0)
  const [lastStep, setLastStep] = useState(step)
  if (step !== lastStep) { setLastStep(step); if (step === 1) setCount((c) => c + 1) }
  const balance = 12500 + count * 20000
  return (
    <div ref={ref} className="relative w-full">
      <div className="rounded-2xl bg-[var(--color-paper)] p-4">
        <div className="flex items-center justify-between text-[12px] text-[var(--color-ink)]/55">
          <span>Your SwiftVult account</span><span>Wema Bank</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="tabular font-display text-[22px] font-semibold tracking-[0.04em]">9012 445 871</span>
          <Copy className="h-4 w-4 text-[var(--color-ink)]/40" />
        </div>
        <div className="mt-3 flex items-baseline justify-between border-t border-[var(--color-ink)]/[0.08] pt-3">
          <span className="text-[12px] text-[var(--color-ink)]/55">Balance</span>
          <CountUp value={balance} prefix="₦" className="font-display text-[18px] font-semibold" />
        </div>
      </div>
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            key={count}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="absolute -top-14 right-0 flex items-center gap-2.5 rounded-2xl bg-[var(--color-ink)] py-2 pl-2 pr-3.5 text-white shadow-xl"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#12B76A]"><ArrowDownLeft className="h-4 w-4" /></span>
            <div className="leading-tight">
              <p className="text-[11px] text-white/60">Transfer from GTBank</p>
              <p className="tabular text-[14px] font-semibold">+₦20,000</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Naira price lock vs a moving dollar rate */
function RateVisual() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const [points, setPoints] = useState<number[]>(() => Array.from({ length: 24 }, (_, i) => 1640 + Math.sin(i / 2.2) * 9 + (i % 5) * 1.7))
  const [secs, setSecs] = useState(599)

  useEffect(() => {
    if (!on) return
    const t = setInterval(() => {
      setPoints((p) => [...p.slice(1), Math.max(1618, Math.min(1668, p[p.length - 1] + (Math.random() - 0.5) * 12))])
      setSecs((s) => (s <= 0 ? 599 : s - 1))
    }, 1000)
    return () => clearInterval(t)
  }, [on])

  const path = useMemo(() => {
    const min = 1610, max = 1675, w = 280, h = 70
    return points.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (points.length - 1)) * w},${h - ((v - min) / (max - min)) * h}`).join(" ")
  }, [points])
  const rate = points[points.length - 1]

  return (
    <div ref={ref} className="w-full">
      <div className="flex items-baseline justify-between">
        <span className="text-[12px] text-white/55">$1 today</span>
        <span className="tabular font-display text-[18px] font-semibold">₦{rate.toFixed(2)}</span>
      </div>
      <svg viewBox="0 0 280 74" className="mt-2 h-[74px] w-full" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rate-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6C63FF" stopOpacity=".45" /><stop offset="1" stopColor="#6C63FF" stopOpacity="0" /></linearGradient>
        </defs>
        <path d={`${path} L280,74 L0,74 Z`} fill="url(#rate-fill)" />
        <path d={path} fill="none" stroke="#A9B4FF" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[var(--color-mint)] text-[var(--color-ink)]"><Lock className="h-4 w-4" /></span>
          <div className="leading-tight">
            <p className="text-[11px] text-white/55">Your Netflix price</p>
            <p className="tabular text-[15px] font-semibold">₦41,250</p>
          </div>
        </div>
        <span className="tabular rounded-full bg-white/10 px-2.5 py-1 text-[12px]">
          Locked {String(Math.floor(secs / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}

/* Automatic refund timeline */
const REFUND_STEPS = [1200, 1400, 2800] as const
function RefundVisual() {
  const [ref, on] = useOnScreen<HTMLOListElement>()
  const step = useSequence(REFUND_STEPS, on)
  const rows = [
    { t: "Paid ₦2,150 for a WhatsApp number", s: "10:02" },
    { t: "No code arrived in 20 minutes", s: "10:22" },
    { t: "₦2,150 back in your wallet", s: "10:22" },
  ]
  return (
    <ol ref={ref} className="relative w-full space-y-3">
      <span className="absolute bottom-4 left-[15px] top-4 w-px bg-[var(--color-ink)]/10" aria-hidden="true" />
      {rows.map((r, i) => {
        const reached = step >= i
        const final = i === 2
        return (
          <li key={r.t} className="relative flex items-center gap-3">
            <motion.span
              animate={{ scale: reached ? 1 : 0.8, backgroundColor: reached ? (final ? "#12B76A" : "#14163F") : "#E7E8F0" }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-white"
            >
              {final ? <RotateCcw className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
            </motion.span>
            <motion.div animate={{ opacity: reached ? 1 : 0.35 }} className="flex flex-1 items-center justify-between gap-2 text-[13px]">
              <span className={cn(final && reached && "font-semibold text-[#0B7A47]")}>{r.t}</span>
              <span className="tabular text-[11px] text-[var(--color-ink)]/45">{r.s}</span>
            </motion.div>
          </li>
        )
      })}
    </ol>
  )
}

/* WhatsApp-style support */
const CHAT_STEPS = [1400, 1500, 3200] as const
function ChatVisual() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const step = useSequence(CHAT_STEPS, on)
  return (
    <div ref={ref} className="w-full space-y-2 text-[13px]">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#DCF8C6] px-3.5 py-2 text-[var(--color-ink)]">My DSTV renewal is showing pending 😩</div>
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div key="typing" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-[var(--color-paper)] px-3.5 py-3">
            {[0, 1, 2].map((i) => <span key={i} className="sv-blink h-1.5 w-1.5 rounded-full bg-[var(--color-ink)]/50" style={{ animationDelay: `${i * 0.2}s` }} />)}
          </motion.div>
        ) : step === 2 ? (
          <motion.div key="reply" initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-[var(--color-paper)] px-3.5 py-2">
            Done, it renewed at 10:42 and your receipt is in the app. Enjoy the match ⚽
            <span className="mt-1 block text-[11px] text-[var(--color-ink)]/45">SwiftVult support, 2 min reply</span>
          </motion.div>
        ) : (
          <div className="h-[38px]" />
        )}
      </AnimatePresence>
    </div>
  )
}

/* Referral earnings */
function ReferralVisual() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const [earned, setEarned] = useState(12400)
  const [n, setN] = useState(8)
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => { setEarned((e) => e + [350, 500, 1250][Math.floor(Math.random() * 3)]); setN((x) => x + 1) }, 2200)
    return () => clearInterval(t)
  }, [on])
  const colors = ["#6C63FF", "#FF4D8D", "#1FB6E0", "#FFB020", "#34E0A1"]
  return (
    <div ref={ref} className="flex w-full flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex -space-x-2.5">
          {colors.map((c, i) => (
            <span key={c} className="grid h-10 w-10 place-items-center rounded-full text-[12px] font-bold text-white ring-[3px] ring-[var(--color-night)]" style={{ background: c }}>
              {["TK", "CE", "BA", "FO", "ZN"][i]}
            </span>
          ))}
        </div>
        <div>
          <p className="tabular text-[13px] text-white/60"><CountUp value={n} /> friends joined with your code</p>
          <p className="mt-0.5 rounded-lg bg-white/10 px-2 py-0.5 text-[13px] font-semibold tracking-[0.08em] w-fit">ADA30</p>
        </div>
      </div>
      <div className="sm:text-right">
        <p className="text-[12px] text-white/55">You&apos;ve earned</p>
        <CountUp value={earned} prefix="₦" className="font-display text-[40px] font-bold leading-none tracking-[-0.03em]" />
      </div>
    </div>
  )
}

export function Bento() {
  return (
    <section id="why" className="scroll-mt-20 bg-[var(--color-paper)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-display text-[clamp(36px,5.4vw,64px)] font-bold leading-[1] tracking-[-0.045em] text-[var(--color-ink)]">
            Built around how Nigerians actually pay.
          </h2>
          <p className="max-w-sm text-[16px] leading-[1.6] text-[var(--color-ink)]/65">
            Transfers instead of dollar cards. Prices that don&apos;t move while you&apos;re paying. Money back when something fails.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <article className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#1B1D55,#3A2FA0)] p-2 lg:row-span-2">
            <div className="px-5 pb-4 pt-5 text-white">
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.03em]">Try it now</h3>
              <p className="mt-1 text-[14px] text-white/65">Pick an app and a country, then watch the code arrive. It&apos;s a demo, nothing is charged.</p>
            </div>
            <OtpDemo className="max-w-none bg-transparent p-0 shadow-none" />
          </article>

          <Card title="Top up by bank transfer" body="Every account gets its own bank account number. Send money from any Nigerian bank and your balance updates in seconds.">
            <TransferVisual />
          </Card>

          <Card dark title="Prices locked in Naira" body="The dollar moves. Your price doesn't. Once you start paying, the Naira amount is held for ten minutes.">
            <RateVisual />
          </Card>

          <Card title="Money back, automatically" body="If a code, token or card isn't delivered, the full amount goes back to your wallet without a support ticket.">
            <RefundVisual />
          </Card>

          <Card title="Real people on WhatsApp" body="Stuck? Message us on WhatsApp and talk to someone who can actually fix it.">
            <ChatVisual />
          </Card>

          <article className="relative overflow-hidden rounded-[28px] bg-[var(--color-night)] p-6 text-white sm:p-8 lg:col-span-3">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[var(--color-signal)] opacity-30 blur-[90px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[var(--color-iris)] opacity-40 blur-[90px]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[13px] text-white/60"><Users className="h-4 w-4" />Referrals</span>
                <h3 className="mt-2 font-display text-[28px] font-semibold leading-tight tracking-[-0.03em]">Earn every time a friend pays.</h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/60">Share your code. Your friends get a discount on their first order, and you earn a cut of everything they buy.</p>
              </div>
              <ReferralVisual />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
