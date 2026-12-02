"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDownLeft, Bell, Check, ChevronLeft, Copy, Gift, Lightbulb, MessageSquareText, Plus, Search, Smartphone, Tv, Wifi, Zap,
} from "lucide-react"
import { BrandTile, CountUp, Scramble, services, useSequence } from "./kit"
import { cn } from "@/app/lib/utils"

const spring = { type: "spring", stiffness: 380, damping: 32 } as const

function ScreenHeader({ title, color }: { title: string; color: string }) {
  return (
    <div className="flex items-center justify-between px-5 pb-3 pt-2">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(20,22,63,.08)]"><ChevronLeft className="h-4 w-4" /></span>
      <p className="text-[14px] font-semibold">{title}</p>
      <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white" style={{ background: color }}>₦48,250</span>
    </div>
  )
}

function PayButton({ label, color, pressed, done }: { label: string; color: string; pressed?: boolean; done?: boolean }) {
  return (
    <motion.div
      animate={{ scale: pressed ? 0.96 : 1 }}
      transition={spring}
      className="flex h-12 items-center justify-center gap-2 rounded-2xl text-[14px] font-semibold text-white font-display tracking-[-0.01em]"
      style={{ background: done ? "#12B76A" : color }}
    >
      {done && <Check className="h-4 w-4" />}
      {label}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Wallet home                                                         */
/* ------------------------------------------------------------------ */

const feed = [
  { icon: ArrowDownLeft, title: "Bank transfer", sub: "From GTBank ••4421", amount: 20000, color: "#12B76A" },
  { icon: MessageSquareText, title: "WhatsApp number", sub: "🇺🇸 Code 482 913", amount: -2150, color: services.numbers.color },
  { icon: Smartphone, title: "MTN data, 10 GB", sub: "0803 ••• 2290", amount: -3500, color: services.bills.color },
  { icon: Gift, title: "Netflix gift card", sub: "$25, code delivered", amount: -41250, color: services.gifts.color },
  { icon: Wifi, title: "UK eSIM, 5 GB", sub: "Installed on iPhone", amount: -11600, color: services.esim.color },
  { icon: ArrowDownLeft, title: "Card top-up", sub: "Paystack", amount: 50000, color: "#12B76A" },
]
export function WalletScreen({ playing }: { playing: boolean }) {
  const [head, setHead] = useState(2)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setHead((h) => h + 1), 2400)
    return () => clearInterval(t)
  }, [playing])

  const items = [0, 1, 2, 3].map((o) => {
    const i = head - o
    return { key: i, ...feed[((i % feed.length) + feed.length) % feed.length] }
  })
  let balance = 60000
  for (let i = 0; i <= head; i++) balance += feed[i % feed.length].amount

  const quick = [
    { k: "numbers" as const, icon: MessageSquareText, label: "Numbers" },
    { k: "esim" as const, icon: Wifi, label: "eSIM" },
    { k: "gifts" as const, icon: Gift, label: "Gift cards" },
    { k: "bills" as const, icon: Zap, label: "Bills" },
  ]

  return (
    <div className="flex h-full flex-col px-4 pt-1">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(135deg,#FFB020,#FF5B23)] text-[12px] font-bold text-white">AO</span>
          <div className="leading-tight">
            <p className="text-[11px] text-[var(--color-ink)]/50">Good morning</p>
            <p className="text-[14px] font-semibold">Ada</p>
          </div>
        </div>
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(20,22,63,.08)]">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--color-signal)] ring-2 ring-white" />
        </span>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-[24px] bg-[var(--color-ink)] p-4 text-white">
        <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-[var(--color-iris)] opacity-60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-6 h-32 w-32 rounded-full bg-[var(--color-signal)] opacity-40 blur-2xl" />
        <p className="relative text-[11px] text-white/60">Wallet balance</p>
        <p className="relative mt-1 font-display text-[30px] font-semibold tracking-[-0.03em]">
          <CountUp value={balance} prefix="₦" /><span className="text-white/50">.00</span>
        </p>
        <div className="relative mt-3 flex gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[var(--color-ink)]"><Plus className="h-3.5 w-3.5" />Add money</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium">Account 9012 445 871</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {quick.map((q) => (
          <div key={q.k} className="flex flex-col items-center gap-1.5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: services[q.k].soft, color: services[q.k].color }}>
              <q.icon className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-medium text-[var(--color-ink)]/75">{q.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between px-1">
        <p className="text-[13px] font-semibold">Activity</p>
        <p className="text-[11px] text-[var(--color-ink)]/45">Live</p>
      </div>
      <ul className="relative mt-2 space-y-2">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((it, idx) => (
            <motion.li
              key={it.key}
              layout
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: idx === 3 ? 0.35 : 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={spring}
              className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(20,22,63,.06)]"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl" style={{ background: it.color + "1F", color: it.color }}>
                <it.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-[12.5px] font-semibold">{it.title}</p>
                <p className="truncate text-[11px] text-[var(--color-ink)]/50">{it.sub}</p>
              </div>
              <span className={cn("tabular text-[12.5px] font-semibold", it.amount > 0 ? "text-[#0B8A50]" : "")}>
                {it.amount > 0 ? "+" : "−"}₦{Math.abs(it.amount).toLocaleString()}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Virtual numbers                                                     */
/* ------------------------------------------------------------------ */

const OTP_STEPS = [1700, 2300, 3600] as const

export function NumbersScreen({ playing }: { playing: boolean }) {
  const step = useSequence(OTP_STEPS, playing)
  const c = services.numbers.color
  return (
    <div className="flex h-full flex-col">
      <ScreenHeader title="Get a number" color={c} />
      <div className="flex-1 space-y-3 px-4">
        <div className="rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(20,22,63,.06)]">
          <p className="text-[11px] text-[var(--color-ink)]/50">App</p>
          <div className="mt-2 flex gap-1.5">
            {[["WhatsApp", "#25D366"], ["Telegram", "#2AABEE"], ["Google", "#4285F4"]].map(([n, col], i) => (
              <span key={n} className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium", i === 0 ? "text-white" : "bg-[var(--color-paper)]")} style={i === 0 ? { background: c } : undefined}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: i === 0 ? "#fff" : col }} />{n}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-[var(--color-paper)] px-3 py-2.5 text-[12.5px]">
            <span>🇺🇸 United States</span><span className="text-[var(--color-ink)]/50">+1</span>
          </div>
        </div>

        <div className="relative min-h-[214px] overflow-hidden rounded-2xl p-4 text-white" style={{ background: "linear-gradient(160deg,#1B1D55,#2B2380)" }}>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="price" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-[11px] text-white/60">You pay</p>
                <p className="font-display text-[34px] font-semibold tracking-[-0.03em]">₦2,150</p>
                <p className="mt-2 text-[11.5px] leading-snug text-white/60">One code from WhatsApp on a US number. If no code arrives in 20 minutes, it&apos;s free.</p>
              </motion.div>
            )}
            {step >= 1 && (
              <motion.div key="live" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-white/60">Your number</p>
                    <p className="tabular text-[17px] font-semibold tracking-wide">+1 (415) 555-0193</p>
                  </div>
                  {step === 1 ? (
                    <span className="relative grid h-8 w-8 place-items-center">
                      <span className="sv-ping absolute inset-0 rounded-full bg-white/40" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                  ) : (
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#12B76A]"><Check className="h-4 w-4" /></span>
                  )}
                </div>
                <AnimatePresence>
                  {step === 2 ? (
                    <motion.div key="sms" initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={spring} className="mt-4 rounded-2xl bg-white p-3 text-[var(--color-ink)]">
                      <p className="text-[10.5px] text-[var(--color-ink)]/45">WhatsApp · now</p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--color-ink)]/70">Your WhatsApp code: 482-913. Don&apos;t share this code.</p>
                      <div className="mt-2 flex items-center justify-between">
                        <Scramble text="482 913" className="font-code text-[24px] font-semibold tracking-[0.06em]" />
                        <span className="flex items-center gap-1 rounded-lg bg-[var(--color-paper)] px-2 py-1 text-[11px] font-medium"><Copy className="h-3 w-3" />Copy</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.p key="wait" exit={{ opacity: 0 }} className="mt-5 text-[12px] text-white/60">Waiting for WhatsApp to send the code…</motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <PayButton label={step === 0 ? "Get number for ₦2,150" : step === 1 ? "Number reserved" : "Code received"} color={c} pressed={step === 0} done={step === 2} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Travel eSIM                                                         */
/* ------------------------------------------------------------------ */

const ESIM_STEPS = [2000, 2200, 3400] as const

function QrCode({ seed = 7 }: { seed?: number }) {
  const cells = useMemo(() => {
    const out: [number, number][] = []
    let h = seed * 2654435761
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      const finder = (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17)
      if (finder) continue
      h = (h ^ (h << 13)) >>> 0; h = (h ^ (h >>> 17)) >>> 0; h = (h ^ (h << 5)) >>> 0
      if (h % 100 < 48) out.push([x, y])
    }
    return out
  }, [seed])
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" rx="1.6" fill="#0E1030" />
      <rect x={x + 1} y={y + 1} width="5" height="5" rx="1" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx=".6" fill="#0E1030" />
    </g>
  )
  return (
    <svg viewBox="-1 -1 27 27" className="h-full w-full" aria-hidden="true">
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x + 0.08} y={y + 0.08} width=".84" height=".84" rx=".25" fill="#0E1030" />)}
      {finder(0, 0)}{finder(18, 0)}{finder(0, 18)}
    </svg>
  )
}

export function EsimScreen({ playing }: { playing: boolean }) {
  const step = useSequence(ESIM_STEPS, playing)
  const c = services.esim.color
  const plans = [["1 GB", "7 days", "₦4,850"], ["5 GB", "30 days", "₦11,600"], ["10 GB", "30 days", "₦19,400"]]
  return (
    <div className="flex h-full flex-col">
      <ScreenHeader title="Travel eSIM" color={c} />
      <div className="flex-1 space-y-3 px-4">
        <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-[12.5px] shadow-[0_1px_2px_rgba(20,22,63,.06)]">
          <Search className="h-4 w-4 text-[var(--color-ink)]/40" />
          <span>United Kingdom</span>
          <span className="ml-auto text-[18px] leading-none">🇬🇧</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="plans" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }} className="space-y-2">
              {plans.map(([gb, d, p], i) => (
                <motion.div
                  key={gb}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={cn("flex items-center justify-between rounded-2xl border-2 bg-white px-3.5 py-3", i === 1 ? "" : "border-transparent")}
                  style={i === 1 ? { borderColor: c } : undefined}
                >
                  <div>
                    <p className="text-[14px] font-semibold">{gb}</p>
                    <p className="text-[11px] text-[var(--color-ink)]/50">{d}, 4G/5G</p>
                  </div>
                  <p className="tabular text-[13px] font-semibold">{p}</p>
                </motion.div>
              ))}
              <p className="px-1 pt-1 text-[11px] text-[var(--color-ink)]/45">Works on EE, Vodafone and Three networks</p>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="qr" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={spring} className="rounded-2xl bg-white p-4 text-center">
              <p className="text-[12px] font-semibold">Scan to install</p>
              <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-3 h-[150px] w-[150px]">
                <QrCode />
              </motion.div>
              <p className="mt-3 text-[11px] text-[var(--color-ink)]/50">Or tap to install on this iPhone</p>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="on" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl p-4 text-white" style={{ background: "linear-gradient(160deg,#0A6C8A,#1FB6E0)" }}>
              <div className="flex items-center justify-between">
                <p className="text-[12px] text-white/80">Connected</p>
                <span className="flex items-end gap-[3px]">
                  {[6, 9, 12, 15].map((h, i) => (
                    <motion.span key={h} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.15 * i }} className="w-[4px] origin-bottom rounded-sm bg-white" style={{ height: h }} />
                  ))}
                </span>
              </div>
              <p className="mt-1 font-display text-[24px] font-semibold">EE UK · 5G</p>
              <div className="mt-4 flex items-center gap-4">
                <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="4" />
                  <motion.circle cx="18" cy="18" r="15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="94.2" initial={{ strokeDashoffset: 94.2 }} animate={{ strokeDashoffset: 94.2 * 0.92 }} transition={{ duration: 1.2 }} />
                </svg>
                <div>
                  <p className="tabular text-[20px] font-semibold">4.6 GB</p>
                  <p className="text-[11px] text-white/75">left of 5 GB, 29 days</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <PayButton label={step === 0 ? "Buy 5 GB for ₦11,600" : step === 1 ? "eSIM ready" : "You're online in London"} color={c} pressed={step === 0} done={step === 2} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Gift cards & subscriptions                                          */
/* ------------------------------------------------------------------ */

const GIFT_STEPS = [2100, 1500, 3600] as const
const brands = [
  { n: "Netflix", l: "N", bg: "#E50914" },
  { n: "Spotify", l: "S", bg: "#1DB954" },
  { n: "Apple", l: "A", bg: "#111111" },
  { n: "PlayStation", l: "PS", bg: "#0070D1" },
  { n: "Steam", l: "St", bg: "#1B2838" },
  { n: "Amazon", l: "a", bg: "#FF9900", fg: "#111" },
]

export function GiftsScreen({ playing }: { playing: boolean }) {
  const step = useSequence(GIFT_STEPS, playing)
  const c = services.gifts.color
  return (
    <div className="flex h-full flex-col">
      <ScreenHeader title="Gift cards" color={c} />
      <div className="flex-1 space-y-3 px-4">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.div key="pick" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.97 }} className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {brands.map((b, i) => (
                  <div key={b.n} className={cn("flex flex-col items-center gap-1.5 rounded-2xl border-2 bg-white py-3", i === 0 ? "" : "border-transparent")} style={i === 0 ? { borderColor: c } : undefined}>
                    <BrandTile label={b.l} bg={b.bg} fg={b.fg} size={34} />
                    <span className="text-[11px] font-medium">{b.n}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-white p-3">
                <p className="text-[11px] text-[var(--color-ink)]/50">Amount</p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {["$15", "$25", "$50"].map((a, i) => (
                    <span key={a} className={cn("rounded-xl py-2 text-center text-[13px] font-semibold", i === 1 ? "text-white" : "bg-[var(--color-paper)]")} style={i === 1 ? { background: c } : undefined}>{a}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-[11.5px] text-[var(--color-ink)]/55">You pay, all fees in</span>
                  <span className="tabular font-display text-[20px] font-semibold">₦41,250</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="card" initial={{ opacity: 0, rotateY: -70 }} animate={{ opacity: 1, rotateY: 0 }} transition={{ type: "spring", stiffness: 160, damping: 20 }} style={{ transformPerspective: 800 }} className="space-y-3">
              <div className="relative h-[178px] overflow-hidden rounded-[22px] p-4 text-white" style={{ background: "linear-gradient(135deg,#B20710,#E50914 55%,#FF4D8D)" }}>
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[18px] border-white/10" />
                <p className="font-display text-[22px] font-bold tracking-[-0.02em]">NETFLIX</p>
                <p className="text-[11px] text-white/80">Gift card, US region</p>
                <p className="absolute bottom-12 left-4 font-display text-[30px] font-semibold">$25.00</p>
                <p className="absolute bottom-4 left-4 text-[11px] text-white/80">Delivered 2 seconds after payment</p>
              </div>
              <div className="rounded-2xl bg-white p-3">
                <p className="text-[11px] text-[var(--color-ink)]/50">Your code</p>
                <div className="mt-1 flex items-center justify-between">
                  <Scramble text="NFX7-K2PQ-X9M4" duration={1100} className="font-code text-[15px] font-semibold tracking-[0.04em]" />
                  <Copy className="h-4 w-4 text-[var(--color-ink)]/45" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <PayButton label={step === 0 ? "Pay ₦41,250" : step === 1 ? "Paying from wallet…" : "Card delivered"} color={c} pressed={step === 0} done={step === 2} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Airtime, data & bills                                               */
/* ------------------------------------------------------------------ */

const BILL_STEPS = [2600, 1700, 3600] as const
const METER = "4512 8890 2231"

export function BillsScreen({ playing }: { playing: boolean }) {
  const step = useSequence(BILL_STEPS, playing)
  const c = services.bills.color
  const [typed, setTyped] = useState(METER.length)

  useEffect(() => {
    if (step !== 0 || !playing) return
    let i = 0
    const t0 = setTimeout(() => setTyped(0), 0)
    const t = setInterval(() => { i++; setTyped(i); if (i >= METER.length) clearInterval(t) }, 95)
    return () => { clearTimeout(t0); clearInterval(t) }
  }, [step, playing])

  const tabs = [{ icon: Smartphone, l: "Airtime" }, { icon: Wifi, l: "Data" }, { icon: Tv, l: "TV" }, { icon: Lightbulb, l: "Power" }]
  return (
    <div className="flex h-full flex-col">
      <ScreenHeader title="Pay bills" color="#E08A00" />
      <div className="flex-1 space-y-3 px-4">
        <div className="grid grid-cols-4 gap-1.5">
          {tabs.map((t, i) => (
            <span key={t.l} className={cn("flex flex-col items-center gap-1 rounded-2xl py-2.5 text-[11px] font-medium", i === 3 ? "text-[var(--color-ink)]" : "bg-white")} style={i === 3 ? { background: c } : undefined}>
              <t.icon className="h-4 w-4" />{t.l}
            </span>
          ))}
        </div>

        <div className="space-y-2 rounded-2xl bg-white p-3">
          <div className="flex items-center justify-between rounded-xl bg-[var(--color-paper)] px-3 py-2.5 text-[12.5px]">
            <span className="text-[var(--color-ink)]/55">Provider</span><span className="font-medium">Ikeja Electric, prepaid</span>
          </div>
          <div className="rounded-xl bg-[var(--color-paper)] px-3 py-2.5">
            <p className="text-[10.5px] text-[var(--color-ink)]/50">Meter number</p>
            <p className="tabular text-[15px] font-semibold tracking-wide">
              {METER.slice(0, step === 0 ? typed : METER.length)}
              {step === 0 && typed < METER.length && <span className="sv-blink ml-px inline-block h-4 w-[2px] translate-y-0.5 bg-[var(--color-ink)]" />}
            </p>
          </div>
          <AnimatePresence>
            {step >= 1 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex items-center gap-2 overflow-hidden rounded-xl bg-[#E9FBF2] px-3 py-2 text-[12px] text-[#0B7A47]">
                <Check className="h-3.5 w-3.5" /> Meter belongs to A. OKAFOR, Ikeja
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {step === 2 ? (
            <motion.div key="tok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="rounded-2xl bg-[var(--color-ink)] p-4 text-white">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-white/60">Your token, 47.6 kWh</p>
                <Zap className="h-4 w-4 text-[var(--color-sun)]" />
              </div>
              <Scramble text="4719 2280 5531 6604 9921" duration={1200} className="mt-2 block font-code text-[15px] font-semibold tracking-[0.02em]" />
              <p className="mt-2 text-[11px] text-white/55">Also sent by SMS to 0803 ••• 2290</p>
            </motion.div>
          ) : (
            <motion.div key="amt" exit={{ opacity: 0 }} className="flex items-baseline justify-between rounded-2xl bg-white px-3.5 py-3">
              <span className="text-[12px] text-[var(--color-ink)]/55">Amount</span>
              <span className="tabular font-display text-[22px] font-semibold">₦10,000</span>
            </motion.div>
          )}
        </AnimatePresence>

        <PayButton label={step === 0 ? "Continue" : step === 1 ? "Pay ₦10,100" : "Token delivered"} color={step === 2 ? c : "#E08A00"} pressed={step === 1} done={step === 2} />
      </div>
    </div>
  )
}
