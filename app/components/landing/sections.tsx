"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Gift, MessageSquareText, Plus, Wifi, Zap } from "lucide-react"
import { LogoMark } from "./logo"
import { Phone, services, useOnScreen, type ServiceKey } from "./kit"
import { WalletScreen } from "./screens"
import { phases, stageLabel } from "./progress-data"
import { cn } from "@/app/lib/utils"

/* ---------- Pricing ---------- */

const priceTabs: { key: ServiceKey; icon: typeof Wifi; rows: [string, string, string][]; note: string }[] = [
  {
    key: "numbers", icon: MessageSquareText, note: "One code per number. No code in 20 minutes, no charge.",
    rows: [["🇺🇸", "WhatsApp, United States", "₦2,150"], ["🇬🇧", "Telegram, United Kingdom", "₦1,900"], ["🇨🇦", "Google, Canada", "₦1,500"], ["🇳🇱", "TikTok, Netherlands", "₦2,600"], ["🌍", "Any of 500+ apps", "from ₦1,500"]],
  },
  {
    key: "esim", icon: Wifi, note: "Prices follow the live dollar rate and are locked when you pay.",
    rows: [["🇬🇧", "United Kingdom, 1 GB for 7 days", "₦4,850"], ["🇬🇧", "United Kingdom, 5 GB for 30 days", "₦11,600"], ["🇺🇸", "United States, 5 GB for 30 days", "₦15,500"], ["🇪🇺", "Europe, 39 countries, 5 GB", "₦19,400"], ["🌍", "Global, 190+ countries, 5 GB", "₦29,100"]],
  },
  {
    key: "gifts", icon: Gift, note: "Every fee included. US-region cards unless stated.",
    rows: [["", "Apple gift card, $10", "₦16,500"], ["", "Netflix gift card, $25", "₦41,250"], ["", "Spotify gift card, $30", "₦49,500"], ["", "PlayStation Store, $20", "₦33,000"], ["", "Steam wallet, $20", "₦33,000"]],
  },
  {
    key: "bills", icon: Zap, note: "Airtime, data and TV cost the same as buying from the provider.",
    rows: [["", "Airtime, any network", "Face value"], ["", "Data bundles, any network", "Network price"], ["", "DSTV, GOtv, StarTimes", "Provider price"], ["", "Electricity token, any DisCo", "+₦100 fee"], ["", "Cashback on every bill", "Up to 1%"]],
  },
]

const always = ["No card fees, ever", "Naira price locked while you pay", "Refund if delivery fails", "A receipt for every order"]

export function Pricing() {
  const [tab, setTab] = useState<ServiceKey>("numbers")
  const current = priceTabs.find((t) => t.key === tab)!
  const s = services[tab]

  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(36px,5.4vw,64px)] font-bold leading-[1] tracking-[-0.045em] text-[var(--color-ink)]">
            The price you see is the price you pay.
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-[var(--color-ink)]/65">
            Every price is in Naira and includes every fee. No card charges, no surprise exchange rate at checkout.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <div role="tablist" aria-label="Service" className="inline-flex flex-wrap justify-center gap-1 rounded-2xl bg-[var(--color-paper)] p-1.5">
            {priceTabs.map((t) => {
              const on = t.key === tab
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(t.key)}
                  className={cn("focus-ring relative flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-[14px] font-medium transition-colors", on ? "text-white" : "text-[var(--color-ink)]/65 hover:text-[var(--color-ink)]")}
                >
                  {on && <motion.span layoutId="price-pill" className="absolute inset-0 rounded-xl" style={{ background: t.key === "bills" ? "#E08A00" : services[t.key].color }} transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <t.icon className="relative h-4 w-4" />
                  <span className="relative">{services[t.key].name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] p-2 ring-1 ring-[var(--color-ink)]/[0.07] transition-colors duration-500" style={{ background: s.soft }}>
            <ul className="rounded-[22px] bg-white">
              <AnimatePresence mode="popLayout" initial={false}>
                {current.rows.map(([flag, name, price], i) => (
                  <motion.li
                    key={tab + name}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ delay: i * 0.04, type: "spring", stiffness: 380, damping: 32 }}
                    className="flex items-center justify-between gap-4 border-b border-[var(--color-ink)]/[0.06] px-5 py-4 last:border-0"
                  >
                    <span className="flex items-center gap-3 text-[15px] text-[var(--color-ink)]">
                      {flag ? <span className="text-[18px]">{flag}</span> : <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />}
                      {name}
                    </span>
                    <span className="tabular font-display text-[18px] font-semibold text-[var(--color-ink)]">{price}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <p className="px-4 pb-2 pt-3 text-[12px] text-[var(--color-ink)]/60">{current.note} Sample prices at $1 = ₦1,650.</p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[var(--color-night)] p-7 text-white">
            <div>
              <p className="text-[13px] text-white/55">On every order</p>
              <ul className="mt-5 space-y-4">
                {always.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[15px]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-mint)] text-[var(--color-ink)]"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/register" className="focus-ring inline-flex h-12 items-center justify-center rounded-2xl bg-white text-[14px] font-semibold text-[var(--color-ink)] transition-transform hover:scale-[1.02] active:scale-[0.98] font-display tracking-[-0.01em]">
              Create your account
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Roadmap ---------- */

function PhaseCard({ p, i }: { p: (typeof phases)[number]; i: number }) {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-[24px] bg-white p-6 ring-1 ring-[var(--color-ink)]/[0.07]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold" style={{ color: p.color === "#FFB020" ? "#B86E00" : p.color }}>{p.when}</span>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium", p.stage === "testing" ? "bg-[#E9FBF2] text-[#0B7A47]" : p.stage === "building" ? "bg-[#FFF3DA] text-[#8A5A00]" : "bg-[var(--color-paper)] text-[var(--color-ink)]/60")}>
          {p.stage !== "planned" && <span className={cn("h-1.5 w-1.5 rounded-full", p.stage === "testing" ? "bg-[#12B76A]" : "bg-[#F5A524]")} />}
          {stageLabel[p.stage]}
        </span>
      </div>
      <h3 className="mt-4 font-display text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-ink)]">{p.title}</h3>
      <ul className="mt-4 space-y-2">
        {p.items.map((it) => (
          <li key={it} className="flex items-center gap-2 text-[13.5px] text-[var(--color-ink)]/70">
            <span className="h-1 w-1 rounded-full bg-[var(--color-ink)]/40" />{it}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <div className="flex justify-between text-[12px] text-[var(--color-ink)]/55">
          <span>Progress</span><span className="tabular">{p.percent}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--color-paper)]" role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${p.title} progress`}>
          <motion.div className="h-full rounded-full" style={{ background: p.color }} initial={{ width: 0 }} animate={{ width: on ? `${p.percent}%` : 0 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.1 }} />
        </div>
      </div>
    </motion.div>
  )
}

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-20 bg-[var(--color-paper)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-xl font-display text-[clamp(36px,5.4vw,64px)] font-bold leading-[1] tracking-[-0.045em] text-[var(--color-ink)]">Built in the open.</h2>
            <p className="mt-5 max-w-lg text-[17px] leading-[1.6] text-[var(--color-ink)]/65">
              SwiftVult isn&apos;t open yet. Here&apos;s exactly what we&apos;re shipping and in what order, so you know what to expect on day one.
            </p>
          </div>
          <p className="text-[13px] text-[var(--color-ink)]/50">Updated December 2026</p>
        </div>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[-28px] hidden h-px bg-[var(--color-ink)]/10 lg:block">
            <motion.div className="h-full bg-[linear-gradient(90deg,#6C63FF,#FFB020,#1FB6E0,#FF4D8D)]" initial={{ width: 0 }} whileInView={{ width: "38%" }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((p, i) => <PhaseCard key={p.title} p={p} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

const faqs = [
  { q: "Is SwiftVult open yet?", a: "Not yet. The wallet and virtual numbers are in private testing, and the other services follow in the order on the roadmap. Accounts open as soon as testing is done." },
  { q: "How do I add money?", a: "Send a bank transfer to your own SwiftVult account number, or pay with a Naira card through Paystack. You won't need a dollar card for anything." },
  { q: "What happens if something isn't delivered?", a: "If a code, token or gift card doesn't arrive, the full amount goes back to your wallet automatically. You can see every refund in your history." },
  { q: "Can I use a virtual number more than once?", a: "Each number is for one verification code. Once the code arrives, the number is released. Numbers you can keep for longer are on our list after launch." },
  { q: "Will an eSIM work on my phone?", a: "Most phones from the last few years support eSIM, including iPhone XS and newer and recent Samsung Galaxy and Google Pixel models. We check your device before you pay." },
  { q: "Which gift cards can I buy?", a: "We're starting with Netflix, Spotify, Apple, PlayStation, Steam and Amazon, mostly US-region cards. Tell us on WhatsApp which ones you want next." },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-bold leading-[1] tracking-[-0.045em] text-[var(--color-ink)]">Questions, answered.</h2>
          <p className="mt-5 max-w-sm text-[16px] leading-[1.6] text-[var(--color-ink)]/65">Anything else? We reply on WhatsApp, usually within minutes during the day.</p>
        </div>
        <ul className="space-y-2">
          {faqs.map((f, i) => {
            const on = open === i
            return (
              <li key={f.q} className={cn("rounded-2xl transition-colors", on ? "bg-[var(--color-paper)]" : "hover:bg-[var(--color-paper)]/60")}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                  className="focus-ring flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left text-[16px] font-medium text-[var(--color-ink)]"
                >
                  {f.q}
                  <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 28 }} className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors", on ? "bg-[var(--color-ink)] text-white" : "bg-[var(--color-paper)] text-[var(--color-ink)]")}>
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 34 }} className="overflow-hidden">
                      <p className="max-w-xl px-5 pb-5 text-[14.5px] leading-relaxed text-[var(--color-ink)]/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Final call to action ---------- */

export function FinalCta() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={ref} className="sv-noise relative isolate grid items-center gap-12 overflow-hidden rounded-[36px] bg-[linear-gradient(120deg,#3A2FA0_0%,#6C63FF_45%,#FF5B23_100%)] px-6 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:gap-10 lg:py-20">
          <svg aria-hidden="true" className="sv-spin-slow pointer-events-none absolute -right-40 -top-40 -z-10 h-[640px] w-[640px] text-white" viewBox="0 0 640 640" fill="none">
            {[310, 250, 190, 130].map((r, i) => <circle key={r} cx="320" cy="320" r={r} stroke="currentColor" strokeOpacity={0.12} strokeDasharray={i % 2 ? "3 12" : undefined} />)}
          </svg>
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-[clamp(36px,5.4vw,64px)] font-bold leading-[0.98] tracking-[-0.045em]">
              Stop asking friends abroad to pay for you.
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.6] text-white/85">
              Numbers, eSIMs, gift cards and bills, paid from your own Naira wallet. Accounts open soon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="focus-ring inline-flex h-12 items-center rounded-2xl bg-white px-6 text-[14px] font-semibold text-[var(--color-ink)] transition-transform hover:scale-[1.03] active:scale-[0.98] font-display tracking-[-0.01em]">Create your account</Link>
              <a href="#roadmap" className="focus-ring inline-flex h-12 items-center rounded-2xl px-6 text-[14px] font-semibold text-white ring-1 ring-white/40 hover:bg-white/10 font-display tracking-[-0.01em]">See the roadmap</a>
            </div>
          </div>
          <div className="relative z-10 flex justify-center lg:pr-6">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-[80px]" />
            <motion.div
              initial={{ y: 60, opacity: 0, rotate: 0 }}
              whileInView={{ y: 0, opacity: 1, rotate: -4 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 70, damping: 18 }}
              className="relative"
            >
              <div className="sv-float" style={{ animationDuration: "7s" }}>
                <Phone scale={0.8}><WalletScreen playing={on} /></Phone>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */

export function SiteFooter() {
  const cols = [
    { title: "Services", links: [["Virtual numbers", "#how"], ["Travel eSIMs", "#how"], ["Gift cards", "#how"], ["Airtime and bills", "#how"]] },
    { title: "Company", links: [["Why SwiftVult", "#why"], ["Security", "#trust"], ["Roadmap", "#roadmap"], ["FAQ", "#faq"]] },
    { title: "Account", links: [["Sign in", "/login"], ["Create account", "/register"], ["Reset password", "/forgot-password"]] },
  ]
  return (
    <footer className="relative overflow-hidden bg-[var(--color-night)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="focus-ring inline-flex items-center gap-2.5 rounded-lg">
            <LogoMark tone="light" />
            <span className="font-display text-[19px] font-bold tracking-[-0.03em]">SwiftVult</span>
          </Link>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/55">Numbers, eSIMs, gift cards and bills, all from one Naira wallet.</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-[13px] font-semibold">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map(([label, href]) => (
                <li key={label}><a href={href} className="focus-ring rounded text-[14px] text-white/55 transition-colors hover:text-white">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 border-t border-white/10 px-4 py-6 text-[12px] text-white/45 sm:px-6">
        <p>© {new Date().getFullYear()} SwiftVult. Built in Nigeria.</p>
        <p>Payments processed by Paystack.</p>
      </div>
      <p aria-hidden="true" className="pointer-events-none select-none bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0)_80%)] bg-clip-text px-4 text-center font-display text-[clamp(80px,21vw,300px)] font-bold leading-[0.8] tracking-[-0.06em] text-transparent">
        SwiftVult
      </p>
    </footer>
  )
}
