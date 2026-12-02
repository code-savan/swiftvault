"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Check, Copy, RotateCcw, Signal } from "lucide-react"
import { cn } from "@/app/lib/utils"
import { Scramble } from "./kit"

const services = [
  { id: "wa", name: "WhatsApp", color: "#25D366", sender: "WhatsApp", template: (c: string) => `Your WhatsApp code: ${c.slice(0, 3)}-${c.slice(3)}. Don't share this code with others.` },
  { id: "tg", name: "Telegram", color: "#2AABEE", sender: "Telegram", template: (c: string) => `Telegram code: ${c}. Do not give this code to anyone, even if they say they are from Telegram!` },
  { id: "go", name: "Google", color: "#4285F4", sender: "Google", template: (c: string) => `G-${c} is your Google verification code.` },
  { id: "tt", name: "TikTok", color: "#111111", sender: "TikTok", template: (c: string) => `[TikTok] ${c} is your verification code, valid for 5 minutes.` },
  { id: "ig", name: "Instagram", color: "#E1306C", sender: "Instagram", template: (c: string) => `${c.slice(0, 3)} ${c.slice(3)} is your Instagram code. Don't share it.` },
]

const countries = [
  { id: "us", name: "United States", flag: "🇺🇸", dial: "+1", pattern: "(###) ###-####" },
  { id: "gb", name: "United Kingdom", flag: "🇬🇧", dial: "+44", pattern: "7### ######" },
  { id: "ca", name: "Canada", flag: "🇨🇦", dial: "+1", pattern: "(###) ###-####" },
  { id: "nl", name: "Netherlands", flag: "🇳🇱", dial: "+31", pattern: "6 ########" },
  { id: "id", name: "Indonesia", flag: "🇮🇩", dial: "+62", pattern: "8## #### ####" },
]

type Phase = "idle" | "reserving" | "waiting" | "received"

function seeded(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

/** Mirrors the real pricing bounds in app/lib/otp-pricing.ts (₦1,500 to ₦6,000). */
function priceFor(serviceId: string, countryId: string) {
  const r = seeded(serviceId + countryId)()
  return Math.round((1500 + r * 3200) / 50) * 50
}

function fillPattern(pattern: string, rand: () => number) {
  return pattern.replace(/#/g, () => String(Math.floor(rand() * 10)))
}

export function OtpDemo({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const [service, setService] = useState(services[0])
  const [country, setCountry] = useState(countries[0])
  const [phase, setPhase] = useState<Phase>("idle")
  const [number, setNumber] = useState("")
  const [code, setCode] = useState("")
  const [elapsed, setElapsed] = useState(0)
  const [copied, setCopied] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const price = priceFor(service.id, country.id)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(() => {
    if (phase !== "waiting") return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [phase])

  function reset() {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase("idle")
    setElapsed(0)
    setCopied(false)
  }

  function start() {
    reset()
    const rand = seeded(`${service.id}${country.id}${Date.now()}`)
    setNumber(`${country.dial} ${fillPattern(country.pattern, rand)}`)
    setCode(String(Math.floor(100000 + rand() * 899999)))
    setPhase("reserving")
    const speed = reduce ? 0.4 : 1
    timers.current.push(setTimeout(() => setPhase("waiting"), 900 * speed))
    timers.current.push(setTimeout(() => setPhase("received"), 4200 * speed))
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      timers.current.push(setTimeout(() => setCopied(false), 1600))
    } catch {
      /* clipboard can be blocked; the code is still visible */
    }
  }

  const busy = phase === "reserving" || phase === "waiting"

  return (
    <div className={cn("relative w-full max-w-[440px] rounded-[28px] bg-[var(--color-ink)] p-2 text-white shadow-[0_30px_80px_-20px_rgba(20,22,63,0.55)]", className)}>
      <div className="h-full rounded-[22px] bg-[var(--color-ink-2)] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-medium text-white/70">Get a number</p>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/70">Demo, no charge</span>
        </div>

        {/* Service picker */}
        <div className="mt-4" role="radiogroup" aria-label="Service">
          <p className="mb-2 text-[12px] text-white/50">Which app is sending the code?</p>
          <div className="flex flex-wrap gap-1.5">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={service.id === s.id}
                disabled={busy}
                onClick={() => { setService(s); if (phase === "received") reset() }}
                className={cn(
                  "focus-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] transition-colors",
                  service.id === s.id
                    ? "border-white bg-white text-[var(--color-ink)]"
                    : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                )}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: s.color === "#111111" ? "#FFFFFF" : s.color, boxShadow: service.id === s.id && s.color === "#111111" ? "inset 0 0 0 1px #14163F" : undefined }} />
                {s.name}
              </button>
            ))}
          </div>
        </div>

        {/* Country picker */}
        <div className="mt-4">
          <label htmlFor="demo-country" className="mb-2 block text-[12px] text-white/50">Number from</label>
          <div className="relative">
            <select
              id="demo-country"
              value={country.id}
              disabled={busy}
              onChange={(e) => { setCountry(countries.find((c) => c.id === e.target.value)!); if (phase === "received") reset() }}
              className="focus-ring h-11 w-full appearance-none rounded-xl border border-white/15 bg-white/5 pl-3 pr-10 text-[14px] text-white outline-none"
            >
              {countries.map((c) => (
                <option key={c.id} value={c.id} className="text-[var(--color-ink)]">
                  {c.flag}  {c.name} ({c.dial})
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>

        {/* Screen */}
        <div className="mt-5 min-h-[212px] rounded-2xl bg-[var(--color-ink)] p-4" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {phase === "idle" && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-[180px] flex-col justify-between">
                <div>
                  <p className="text-[12px] text-white/50">You pay</p>
                  <p className="font-display tabular text-[34px] font-semibold leading-none tracking-[-0.03em]">₦{price.toLocaleString()}</p>
                </div>
                <p className="text-[12px] leading-relaxed text-white/50">
                  A {country.name} number for {service.name}. It works for one code, then it&apos;s released.
                </p>
              </motion.div>
            )}

            {phase !== "idle" && (
              <motion.div key="session" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[12px] text-white/50">{country.flag} Your number</p>
                    <p className="tabular text-[17px] font-medium tracking-wide">{phase === "reserving" ? "Reserving…" : number}</p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium",
                      phase === "received" ? "bg-[var(--color-live)]/15 text-[#5BE3A5]" : "bg-white/10 text-white/70"
                    )}
                  >
                    {phase === "received" ? <Check className="h-3 w-3" /> : <Signal className="sv-blink h-3 w-3" />}
                    {phase === "received" ? "Code received" : phase === "reserving" ? "Connecting" : `Waiting ${elapsed}s`}
                  </span>
                </div>

                <AnimatePresence>
                  {phase === "received" ? (
                    <motion.div
                      key="sms"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="rounded-xl bg-white p-3 text-[var(--color-ink)]"
                    >
                      <p className="text-[11px] text-[var(--color-ink)]/50">From {service.sender}</p>
                      <p className="mt-1 text-[12px] leading-snug text-[var(--color-ink)]/75">{service.template(code)}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <Scramble text={code} className="font-code text-[24px] font-semibold tracking-[0.06em]" />
                        <button
                          type="button"
                          onClick={copy}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-paper)] px-2.5 py-1.5 text-[12px] font-medium hover:bg-[#E7E9F2]"
                        >
                          {copied ? <Check className="h-3.5 w-3.5 text-[var(--color-live)]" /> : <Copy className="h-3.5 w-3.5" />}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="wait" exit={{ opacity: 0 }} className="space-y-2 pt-1">
                      <div className="h-2.5 w-4/5 rounded-full bg-white/10" />
                      <div className="h-2.5 w-3/5 rounded-full bg-white/10" />
                      <div className="h-2.5 w-2/5 rounded-full bg-white/10" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={start}
            disabled={busy}
            className="focus-ring h-12 flex-1 rounded-xl bg-[var(--color-signal)] text-[14px] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-signal-hover)] disabled:opacity-60"
          >
            {phase === "received" ? "Get another number" : busy ? "Working…" : `Get number for ₦${price.toLocaleString()}`}
          </button>
          {phase === "received" && (
            <button type="button" onClick={reset} aria-label="Start over" className="focus-ring grid h-12 w-12 place-items-center rounded-xl border border-white/15 text-white/70 hover:text-white">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
