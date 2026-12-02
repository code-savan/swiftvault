"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import Image from "next/image"
import { Gift, MessageSquareText, QrCode, Tv, Wallet } from "lucide-react"

const feed = [
  { icon: Wallet, title: "Wallet topped up", detail: "Bank transfer via Paystack", value: "+₦20,000" },
  { icon: MessageSquareText, title: "WhatsApp code received", detail: "🇺🇸 +1 (415) ••• 2291", value: "482 913" },
  { icon: QrCode, title: "eSIM ready to install", detail: "🇬🇧 United Kingdom, 5 GB for 30 days", value: "Scan QR" },
  { icon: Gift, title: "Netflix card delivered", detail: "$25, US region", value: "₦41,250" },
  { icon: Tv, title: "DSTV Compact renewed", detail: "Smartcard ••• 4471", value: "Done" },
  { icon: MessageSquareText, title: "Telegram code received", detail: "🇳🇱 +31 6 •••• 4410", value: "70415" },
]

export function AuthShowcase() {
  const reduce = useReducedMotion()
  const [head, setHead] = useState(3)

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setHead((h) => h + 1), 2800)
    return () => clearInterval(t)
  }, [reduce])

  const visible = [0, 1, 2, 3].map((offset) => {
    const i = head - offset
    return { key: i, item: feed[((i % feed.length) + feed.length) % feed.length] }
  })

  return (
    <aside className="relative isolate hidden overflow-hidden bg-[var(--color-night)] text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-14">
      <Image src="/images/hero-vault.jpg" alt="" fill sizes="50vw" className="-z-10 object-cover object-[50%_70%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,10,38,0.92)_0%,rgba(11,10,38,0.35)_45%,rgba(11,10,38,0.85)_100%)]" />

      <div className="relative max-w-md">
        <p className="font-display text-[42px] font-bold leading-[1.02] tracking-[-0.035em] xl:text-[50px]">
          Your Naira, unlocked.
        </p>
        <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/60">
          Verification numbers, travel eSIMs, gift cards and bills, all from one wallet you top up by bank transfer.
        </p>
      </div>

      <div className="relative">
        <p className="mb-3 text-[12px] text-white/45">A preview of your activity feed</p>
        <ul className="relative space-y-2.5" aria-hidden="true">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map(({ key, item }, idx) => {
              const Icon = item.icon
              return (
                <motion.li
                  key={key}
                  layout={!reduce}
                  initial={{ opacity: 0, y: -16, scale: 0.98 }}
                  animate={{ opacity: 1 - idx * 0.22, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", stiffness: 300, damping: 32 }}
                  className="flex items-center gap-3.5 rounded-2xl bg-[rgba(14,15,45,0.6)] px-4 py-3.5 ring-1 ring-white/10 backdrop-blur-xl"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10">
                    <Icon className="h-4 w-4 text-white/85" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium">{item.title}</p>
                    <p className="truncate text-[12px] text-white/50">{item.detail}</p>
                  </div>
                  <span className="tabular shrink-0 font-display text-[15px] font-semibold">{item.value}</span>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      </div>
    </aside>
  )
}
