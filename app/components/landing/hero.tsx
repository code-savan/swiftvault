"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Check, Gift, Landmark, MessageSquareText, ShieldCheck, Wifi, Zap } from "lucide-react"
import { Phone, services, useOnScreen } from "./kit"
import { GiftsScreen, NumbersScreen, WalletScreen } from "./screens"

const words = [
  { text: "WhatsApp codes", color: services.numbers.color },
  { text: "UK mobile data", color: services.esim.color },
  { text: "Netflix", color: services.gifts.color },
  { text: "DSTV", color: "#E08A00" },
  { text: "Telegram codes", color: services.numbers.color },
  { text: "Steam credit", color: services.gifts.color },
  { text: "MTN data", color: "#E08A00" },
]

function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [])
  const w = words[i]
  return (
    <motion.span layout className="relative inline-flex justify-center whitespace-nowrap px-[0.14em]" transition={{ type: "spring", stiffness: 260, damping: 30 }}>
      <motion.span layout aria-hidden="true" className="absolute inset-x-0 bottom-[0.02em] top-[0.12em] -z-10 rounded-[0.2em]" animate={{ backgroundColor: w.color }} transition={{ duration: 0.5 }} />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={w.text}
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="inline-block"
        >
          {w.text}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  )
}

/* Notifications that drift out of the open vault door. Positions are % of the image. */
const chips = [
  { icon: MessageSquareText, title: "Code received", value: "482 913", color: services.numbers.color, pos: "left-[14%] top-[50%] lg:left-[22%]", delay: "0s" },
  { icon: Wifi, title: "eSIM connected", value: "🇬🇧 5G", color: services.esim.color, pos: "right-[12%] top-[44%] lg:right-[20%]", delay: "-2s" },
  { icon: Zap, title: "Power token", value: "47.6 kWh", color: "#E08A00", pos: "left-[8%] top-[74%] lg:left-[16%]", delay: "-4s" },
  { icon: Gift, title: "Netflix card", value: "$25 sent", color: services.gifts.color, pos: "right-[6%] top-[70%] lg:right-[14%]", delay: "-1s" },
]

const tape = [
  ["🇺🇸", "WhatsApp number", "₦2,150", services.numbers.color],
  ["🇬🇧", "UK eSIM, 5 GB", "₦11,600", services.esim.color],
  ["", "Netflix $25", "₦41,250", services.gifts.color],
  ["", "MTN 10 GB data", "₦3,500", services.bills.color],
  ["🇬🇧", "Telegram number", "₦1,900", services.numbers.color],
  ["", "DSTV Compact", "Network price", services.bills.color],
  ["🌍", "Europe eSIM, 5 GB", "₦19,400", services.esim.color],
  ["", "Apple gift card $10", "₦16,500", services.gifts.color],
  ["", "Ikeja Electric token", "+₦100 fee", services.bills.color],
  ["🇨🇦", "Google number", "₦1,500", services.numbers.color],
] as const

function PriceTape() {
  const row = [...tape, ...tape]
  return (
    <div className="sv-marquee-paused relative overflow-hidden border-y border-white/[0.07] bg-[var(--color-night)] py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className="sv-marquee flex w-max gap-10" style={{ ["--sv-marquee-duration" as string]: "60s" }} aria-label="Sample prices">
        {row.map(([flag, name, price, color], i) => (
          <li key={i} className="flex items-center gap-2.5 whitespace-nowrap text-[13px]" aria-hidden={i >= tape.length}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
            {flag && <span>{flag}</span>}
            <span className="text-white/55">{name}</span>
            <span className="tabular font-display font-semibold text-white">{price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[#0B0A26] pt-[76px] text-white">
      {/* Sky glow that blends into the photo's own sky */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(108,99,255,0.28),transparent_60%)]" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-20 mx-auto max-w-6xl px-4 pt-14 text-center sm:px-6 sm:pt-16">
        <motion.a
          href="#roadmap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="focus-ring mx-auto inline-flex items-center gap-2 rounded-full bg-white/[0.07] py-1 pl-1 pr-3 text-[12.5px] text-white/80 ring-1 ring-white/15 backdrop-blur-md hover:bg-white/[0.12]"
        >
          <span className="rounded-full bg-[var(--color-signal)] px-2 py-0.5 font-display text-[11px] font-semibold text-[var(--color-ink)]">New</span>
          Bills, airtime and gift cards are joining the wallet
          <ArrowRight className="h-3.5 w-3.5" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          className="mx-auto mt-7 max-w-5xl font-display text-[clamp(40px,7vw,92px)] font-bold leading-[1] tracking-[-0.035em]"
        >
          Buy <RotatingWord />
          <br />
          and pay in Naira.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-6 max-w-[36rem] text-[17px] leading-[1.6] text-white/70"
        >
          One Naira wallet for verification numbers, travel eSIMs, gift cards and bills. Top up by bank transfer and get what you paid for in seconds. No dollar card needed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/register" className="focus-ring group inline-flex h-12 items-center gap-2 rounded-2xl bg-white px-6 font-display text-[14px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
            Create your account
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a href="#how" className="focus-ring inline-flex h-12 items-center gap-2 rounded-2xl bg-white/[0.06] px-6 font-display text-[14px] font-semibold tracking-[-0.01em] text-white ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/[0.12]">
            See it work
          </a>
        </motion.div>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-white/60">
          <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[var(--color-mint)]" />Payments by Paystack</li>
          <li className="flex items-center gap-1.5"><Landmark className="h-4 w-4 text-[var(--color-mint)]" />Top up by bank transfer</li>
          <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-[var(--color-mint)]" />Refund if delivery fails</li>
        </ul>
      </motion.div>

      {/* The vault */}
      <div className="relative z-10 -mt-[26vw] w-[180%] -translate-x-[22%] sm:-mt-[24vw] sm:w-full sm:translate-x-0">
        <motion.div style={{ scale: imgScale, y: imgY }} className="relative aspect-[1672/941] w-full origin-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,black_38%,black_82%,transparent_100%)]">
          <Image src="/images/hero-vault.jpg" alt="" fill priority sizes="(max-width: 640px) 180vw, 100vw" className="object-cover" />
          {/* light spilling from the door */}
          <div aria-hidden="true" className="sv-breathe absolute left-[52%] top-[58%] h-[30%] w-[16%] rounded-full bg-[var(--color-signal)] opacity-40 mix-blend-screen blur-[60px]" />
        </motion.div>

        {chips.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, scale: 0.6, x: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.18, type: "spring", stiffness: 220, damping: 20 }}
            className={`absolute z-20 hidden sm:block ${c.pos}`}
          >
            <div className="sv-float flex items-center gap-3 rounded-2xl bg-[rgba(14,15,45,0.55)] py-2.5 pl-2.5 pr-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15 backdrop-blur-xl" style={{ animationDelay: c.delay }}>
              <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: c.color }}>
                <c.icon className="h-4 w-4 text-white" />
              </span>
              <div className="text-left leading-tight">
                <p className="text-[11px] text-white/60">{c.title}</p>
                <p className="tabular font-display text-[14px] font-semibold">{c.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <PriceTape />
    </section>
  )
}

/* Phones rise out of the vault's glow as you scroll in. */
export function WalletShowcase() {
  const ref = useRef<HTMLElement>(null)
  const [stageRef, onScreen] = useOnScreen<HTMLDivElement>()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const rise = useTransform(scrollYProgress, [0, 1], [220, 0])
  const sideRise = useTransform(scrollYProgress, [0, 1], [320, 40])
  const spread = useTransform(scrollYProgress, [0.2, 1], [0, 1])
  const leftX = useTransform(spread, [0, 1], ["-50%", "-128%"])
  const rightX = useTransform(spread, [0, 1], ["-50%", "28%"])
  const leftR = useTransform(spread, [0, 1], [0, -8])
  const rightR = useTransform(spread, [0, 1], [0, 8])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[var(--color-night)] pb-8 pt-24 text-white sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,91,35,0.45),rgba(108,99,255,0.25)_55%,transparent)] blur-2xl" />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-[clamp(34px,5vw,60px)] font-bold leading-[1.02] tracking-[-0.035em]">The whole vault, in your pocket.</h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.6] text-white/65">
          Your balance, every order and every receipt, live on one screen. Watch money land and codes arrive as they happen.
        </p>
      </div>

      <div ref={stageRef} className="relative mx-auto mt-16 h-[600px] max-w-6xl sm:h-[660px]">
        <motion.div style={{ x: leftX, y: sideRise, rotate: leftR }} className="absolute left-1/2 top-10 hidden md:block">
          <div className="opacity-90"><Phone scale={0.84}><NumbersScreen playing={onScreen} /></Phone></div>
        </motion.div>
        <motion.div style={{ x: rightX, y: sideRise, rotate: rightR }} className="absolute left-1/2 top-10 hidden md:block">
          <div className="opacity-90"><Phone scale={0.84}><GiftsScreen playing={onScreen} /></Phone></div>
        </motion.div>
        <motion.div style={{ y: rise }} className="absolute left-1/2 top-0 z-10 -translate-x-1/2">
          <Phone><WalletScreen playing={onScreen} /></Phone>
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-[var(--color-night)] via-[var(--color-night)]/80 to-transparent" />
      </div>
    </section>
  )
}
