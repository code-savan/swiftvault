import Link from "next/link"
import { cn } from "@/app/lib/utils"

/**
 * Vault-door mark: a round door with two hinges, a three-spoke handle wheel
 * and an orange hub. Reads as a vault even at 24px.
 */
export function LogoMark({ className, tone = "ink" }: { className?: string; tone?: "ink" | "light" }) {
  const body = tone === "ink" ? "#14163F" : "#FFFFFF"
  const line = tone === "ink" ? "#FFFFFF" : "#14163F"
  const cx = 21.5
  const cy = 20
  const spokes = [-90, 30, 150].map((deg) => {
    const r = (deg * Math.PI) / 180
    return { x: +(cx + Math.cos(r) * 7.2).toFixed(2), y: +(cy + Math.sin(r) * 7.2).toFixed(2) }
  })
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-8 w-8", className)}>
      <rect width="40" height="40" rx="11" fill={body} />
      <rect x="5.2" y="12.2" width="3.6" height="4.6" rx="1.3" fill={line} />
      <rect x="5.2" y="23.2" width="3.6" height="4.6" rx="1.3" fill={line} />
      <circle cx={cx} cy={cy} r="12.6" fill="none" stroke={line} strokeWidth="2.6" />
      {spokes.map((p, i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={line} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={p.x} cy={p.y} r="1.9" fill={line} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r="3.1" fill="#FF5B23" />
    </svg>
  )
}

export function Logo({ tone = "ink", className }: { tone?: "ink" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("focus-ring inline-flex items-center gap-2.5 rounded-lg", className)} aria-label="SwiftVult home">
      <LogoMark tone={tone} />
      <span className={cn("font-display text-[18px] font-bold tracking-[-0.02em]", tone === "ink" ? "text-[var(--color-ink)]" : "text-white")}>
        SwiftVult
      </span>
    </Link>
  )
}
