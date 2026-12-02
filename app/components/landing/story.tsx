"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Gift, MessageSquareText, Wifi, Zap } from "lucide-react"
import { Phone, services, useOnScreen, type ServiceKey } from "./kit"
import { BillsScreen, EsimScreen, GiftsScreen, NumbersScreen } from "./screens"
import { cn } from "@/app/lib/utils"

type Step = {
  key: ServiceKey
  icon: ComponentType<{ className?: string }>
  title: string
  body: string
  facts: string[]
  Screen: ComponentType<{ playing: boolean }>
}

const steps: Step[] = [
  {
    key: "numbers",
    icon: MessageSquareText,
    title: "Verify any app with a number that isn't yours.",
    body: "Pick the app and the country. You get a fresh number, the code lands in seconds, and the number is released once you're in.",
    facts: ["WhatsApp, Telegram, Google, TikTok and 500+ more", "Numbers from 150+ countries, from ₦1,500", "No code in 20 minutes means no charge"],
    Screen: NumbersScreen,
  },
  {
    key: "esim",
    icon: Wifi,
    title: "Land abroad already online.",
    body: "Buy data for your trip before you fly. Scan a QR code, switch it on when you land, and skip the airport SIM queue.",
    facts: ["Plans for 190+ countries and regions", "From ₦3,900 for 1 GB", "Installs in under a minute on most phones"],
    Screen: EsimScreen,
  },
  {
    key: "gifts",
    icon: Gift,
    title: "Pay Netflix, Spotify and Apple without a dollar card.",
    body: "Choose the brand and the amount, pay from your Naira wallet, and the code arrives the moment your payment clears.",
    facts: ["Netflix, Spotify, Apple, PlayStation, Steam, Amazon", "The Naira price you see includes every fee", "Codes delivered instantly, saved in your history"],
    Screen: GiftsScreen,
  },
  {
    key: "bills",
    icon: Zap,
    title: "Airtime, data, TV and power in one tap.",
    body: "Top up any network, renew DSTV or GOtv, and buy electricity tokens for every DisCo. Tokens show in the app and arrive by SMS.",
    facts: ["MTN, Airtel, Glo and 9mobile", "Same price as buying from your network", "Prepaid tokens for all 11 DisCos"],
    Screen: BillsScreen,
  },
]

function StepCopy({ step, index, active }: { step: Step; index: number; active: boolean }) {
  const s = services[step.key]
  return (
    <div className={cn("transition-opacity duration-500 lg:max-w-[460px]", active ? "opacity-100" : "lg:opacity-35")}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: s.color }}>
          <step.icon className="h-5 w-5" />
        </span>
        <p className="text-[14px] font-semibold" style={{ color: step.key === "bills" ? "#B86E00" : s.color }}>
          {s.name}
        </p>
        <span className="tabular text-[12px] text-[var(--color-ink)]/40">{index + 1} of 4</span>
      </div>
      <h3 className="mt-5 font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--color-ink)]">{step.title}</h3>
      <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink)]/65">{step.body}</p>
      <ul className="mt-6 space-y-2.5">
        {step.facts.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink)]/80">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: s.soft, color: step.key === "bills" ? "#B86E00" : s.color }}>
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Mobile: each step carries its own phone, playing only while on screen. */
function MobileStep({ step, index }: { step: Step; index: number }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>("-20% 0px -20% 0px")
  const s = services[step.key]
  return (
    <div ref={ref} className="space-y-10">
      <StepCopy step={step} index={index} active />
      <div className="relative flex justify-center">
        <div aria-hidden="true" className="absolute top-1/4 h-64 w-64 rounded-full opacity-50 blur-[80px]" style={{ background: s.color }} />
        <Phone scale={0.86}><step.Screen playing={onScreen} /></Phone>
      </div>
    </div>
  )
}

export function Story() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const [stageRef, stageOnScreen] = useOnScreen<HTMLDivElement>()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const current = steps[active]
  const s = services[current.key]

  return (
    <motion.section
      id="how"
      className="relative isolate scroll-mt-20 overflow-clip"
      initial={{ backgroundColor: services.numbers.soft }}
      animate={{ backgroundColor: s.soft }}
      transition={{ duration: 0.7 }}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full opacity-25 blur-[120px]" animate={{ backgroundColor: s.color }} transition={{ duration: 0.8 }} />

      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-[clamp(36px,5.4vw,64px)] font-bold leading-[1] tracking-[-0.045em] text-[var(--color-ink)]">
            One wallet. Four things you pay for every week.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.6] text-[var(--color-ink)]/65">
            Scroll through each one. The phone shows the real flow, from tap to delivery.
          </p>
        </div>

        {/* Desktop: pinned phone */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            {steps.map((step, i) => (
              <div
                key={step.key}
                ref={(el) => { refs.current[i] = el }}
                data-index={i}
                className="flex min-h-[88vh] items-center"
              >
                <StepCopy step={step} index={i} active={active === i} />
              </div>
            ))}
          </div>

          <div ref={stageRef} className="sticky top-0 flex h-screen items-center">
            <div className="relative">
              <motion.div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px]" animate={{ backgroundColor: s.color }} transition={{ duration: 0.7 }} />
              <svg aria-hidden="true" className="sv-spin-slow absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 text-[var(--color-ink)]" viewBox="0 0 560 560" fill="none">
                <circle cx="280" cy="280" r="270" stroke="currentColor" strokeOpacity=".08" strokeDasharray="2 10" />
                <circle cx="280" cy="280" r="220" stroke="currentColor" strokeOpacity=".06" />
              </svg>
              <Phone>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.key}
                    className="h-full"
                    initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -24, filter: "blur(4px)" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <current.Screen playing={stageOnScreen} />
                  </motion.div>
                </AnimatePresence>
              </Phone>

              <div className="absolute -right-10 top-1/2 flex -translate-y-1/2 flex-col gap-2" aria-hidden="true">
                {steps.map((st, i) => (
                  <motion.span
                    key={st.key}
                    className="w-1.5 rounded-full"
                    animate={{ height: active === i ? 36 : 8, backgroundColor: active === i ? services[st.key].color : "rgba(20,22,63,0.18)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile and tablet */}
        <div className="mt-16 space-y-24 pb-24 lg:hidden">
          {steps.map((step, i) => <MobileStep key={step.key} step={step} index={i} />)}
        </div>
        <div className="hidden h-16 lg:block" />
      </div>
    </motion.section>
  )
}
