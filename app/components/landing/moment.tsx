"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDownLeft, ArrowRight, Gift, Tv, Wifi } from "lucide-react"
import { services, useOnScreen, useSequence } from "./kit"
import { LogoMark } from "./logo"

const notes = [
  { icon: ArrowDownLeft, title: "Transfer received", body: "+₦20,000 from GTBank", color: "#12B76A" },
  { icon: Gift, title: "Netflix renewed", body: "$25 card applied, ₦41,250", color: services.gifts.color },
  { icon: Tv, title: "DSTV Compact renewed", body: "Receipt saved to your history", color: "#E08A00" },
  { icon: Wifi, title: "eSIM ready for London", body: "Tap to install, 5 GB for 30 days", color: services.esim.color },
]
const STEPS = [1300, 1300, 1300, 2600, 600] as const

function NotificationStack() {
  const [ref, on] = useOnScreen<HTMLDivElement>()
  const step = useSequence(STEPS, on)
  const shown = step === 4 ? [] : notes.slice(0, step + 1)
  return (
    <div ref={ref} className="absolute inset-x-4 top-5 space-y-2 sm:inset-x-auto sm:left-6 sm:top-6 sm:w-[320px]">
      <AnimatePresence initial={false}>
        {shown.map((n) => (
          <motion.div
            key={n.title}
            layout
            initial={{ opacity: 0, y: -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="flex items-center gap-3 rounded-[20px] bg-white/75 p-3 text-[var(--color-ink)] shadow-[0_14px_40px_-16px_rgba(9,10,32,0.6)] ring-1 ring-white/60 backdrop-blur-xl"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--color-ink)]">
              <LogoMark tone="ink" className="h-10 w-10" />
              <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full ring-2 ring-white" style={{ background: n.color }}>
                <n.icon className="h-3 w-3 text-white" />
              </span>
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-[13px] font-semibold">{n.title}</p>
                <span className="text-[11px] text-[var(--color-ink)]/45">now</span>
              </div>
              <p className="truncate text-[12.5px] text-[var(--color-ink)]/65">{n.body}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

const points = [
  ["Pay for it yourself", "Netflix, Spotify, Apple and Steam, straight from your own wallet."],
  ["Top up at 2am if you want", "Bank transfers land in seconds, any time, any day."],
  ["Every receipt in one place", "Orders, refunds and top-ups, searchable whenever you need them."],
]

export function Moment() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[36px] bg-[var(--color-night)] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[520px] lg:min-h-[640px]">
          <Image src="/images/lifestyle.jpg" alt="A young woman smiling at her phone in a Lagos café at dusk" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[50%_30%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-night)]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[var(--color-night)]/70" />
          <NotificationStack />
        </div>

        <div className="relative flex flex-col justify-center p-8 text-white sm:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-signal)] opacity-25 blur-[90px]" />
          <p className="relative font-display text-[clamp(34px,4.4vw,54px)] font-bold leading-[1.02] tracking-[-0.035em]">
            No more &ldquo;abeg, help me pay.&rdquo;
          </p>
          <p className="relative mt-5 max-w-md text-[16px] leading-[1.65] text-white/65">
            No more sending money to a cousin abroad so they can renew your subscription, or begging a friend with a dollar card. Your Naira, your wallet, your call.
          </p>
          <ul className="relative mt-8 space-y-5">
            {points.map(([t, b]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-signal)]" />
                <div>
                  <p className="font-display text-[16px] font-semibold">{t}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/60">{b}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/register" className="focus-ring group relative mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-2xl bg-white px-6 font-display text-[14px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
            Get your wallet
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
