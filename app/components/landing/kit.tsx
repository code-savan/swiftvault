"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"
import { cn } from "@/app/lib/utils"

/** Steps through `durations` (ms) in a loop while `playing`. Pass a module-level constant. */
export function useSequence(durations: readonly number[], playing: boolean) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step])
    return () => clearTimeout(t)
  }, [step, playing, durations])
  return step
}

/** True while the element is on screen; used to pause loops that nobody can see. */
export function useOnScreen<T extends Element>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { margin: margin as `${number}px` })
  return [ref, inView] as const
}

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789"

/** Decodes `text` from random glyphs, keeping separators in place. */
export function Scramble({ text, play = true, duration = 900, className }: { text: string; play?: boolean; duration?: number; className?: string }) {
  const reduce = useReducedMotion()
  const animating = play && !reduce
  const [out, setOut] = useState(text.replace(/[A-Z0-9]/gi, "•"))

  useEffect(() => {
    if (!animating) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const settled = Math.floor(p * text.length)
      setOut(
        text
          .split("")
          .map((ch, i) => (i < settled || !/[A-Z0-9]/i.test(ch) ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      )
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, animating, duration])

  return <span className={cn("tabular", className)}>{animating ? out : text}</span>
}

/** Animates a number from its previous value to `value`. */
export function CountUp({ value, prefix = "", decimals = 0, duration = 0.9, className }: { value: number; prefix?: string; decimals?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  const reduce = useReducedMotion()
  const fmt = (n: number) => prefix + n.toLocaleString("en-NG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduce) { node.textContent = fmt(value); prev.current = value; return }
    const controls = animate(prev.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { node.textContent = fmt(v) },
    })
    prev.current = value
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <span ref={ref} className={cn("tabular", className)}>{fmt(value)}</span>
}

/** iPhone-style frame. Screens are designed at 300×640 and scaled with `scale`. */
export function Phone({ children, scale = 1, className, dark = false }: { children: ReactNode; scale?: number; className?: string; dark?: boolean }) {
  const W = 300
  const H = 640
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: W * scale, height: H * scale }}>
      <div
        className="absolute left-0 top-0 origin-top-left rounded-[52px] bg-[#0C0D18] p-[10px] shadow-[0_50px_100px_-30px_rgba(9,10,32,0.6),inset_0_0_0_1.5px_rgba(255,255,255,0.12)]"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        <div className={cn("relative h-full w-full overflow-hidden rounded-[42px]", dark ? "bg-[#0E1030] text-white" : "bg-[#F6F6FB] text-[var(--color-ink)]")}>
          <div className="relative z-20 flex h-11 items-center justify-between px-7 pt-1 text-[12px] font-semibold">
            <span className="tabular">9:41</span>
            <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><g fill="currentColor"><rect x="0" y="6" width="3" height="4" rx="1" /><rect x="4.3" y="4" width="3" height="6" rx="1" /><rect x="8.6" y="2" width="3" height="8" rx="1" /><rect x="12.9" y="0" width="3" height="10" rx="1" /></g></svg>
              <svg width="24" height="11" viewBox="0 0 24 11" aria-hidden="true"><rect x="0.5" y="0.5" width="20" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity=".4" /><rect x="2" y="2" width="15" height="7" rx="1.6" fill="currentColor" /><rect x="21.6" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" fillOpacity=".4" /></svg>
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 top-11">{children}</div>
          <span className={cn("absolute bottom-2 left-1/2 z-20 h-[5px] w-[110px] -translate-x-1/2 rounded-full", dark ? "bg-white/70" : "bg-black/80")} />
        </div>
      </div>
    </div>
  )
}

/** Brand-ish tile: initials on a brand colour. Names only, no logos. */
export function BrandTile({ label, bg, fg = "#fff", size = 36, className }: { label: string; bg: string; fg?: string; size?: number; className?: string }) {
  return (
    <span
      className={cn("grid shrink-0 place-items-center font-display font-bold", className)}
      style={{ width: size, height: size, borderRadius: size * 0.3, background: bg, color: fg, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {label}
    </span>
  )
}

export const services = {
  numbers: { name: "Virtual numbers", color: "#6C63FF", soft: "#EDEBFF" },
  esim: { name: "Travel eSIMs", color: "#1FB6E0", soft: "#E3F7FD" },
  gifts: { name: "Gift cards", color: "#FF4D8D", soft: "#FFE7F0" },
  bills: { name: "Airtime & bills", color: "#FFB020", soft: "#FFF3DA" },
} as const

export type ServiceKey = keyof typeof services
