"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { LogoMark } from "./logo"
import { cn } from "@/app/lib/utils"

const links = [
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why SwiftVult" },
  { href: "#trust", label: "Security" },
  { href: "#pricing", label: "Pricing" },
  { href: "#roadmap", label: "Roadmap" },
]

export function DevBanner() {
  return (
    <div className="relative z-50 bg-[var(--color-night)] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-[12px] text-white/70">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="sv-ping absolute inset-0 rounded-full bg-[var(--color-signal)]" />
          <span className="relative h-2 w-2 rounded-full bg-[var(--color-signal)]" />
        </span>
        <p>
          SwiftVult is in private testing. Accounts open soon.{" "}
          <a href="#roadmap" className="focus-ring rounded font-medium text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">See the roadmap</a>
        </p>
      </div>
    </div>
  )
}

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="pointer-events-none sticky top-0 z-40 -mb-[76px] px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={cn(
          "pointer-events-auto mx-auto flex h-[60px] max-w-6xl items-center justify-between rounded-2xl px-3 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled
            ? "bg-[rgba(12,13,40,0.72)] shadow-[0_10px_40px_-12px_rgba(9,10,32,0.5),inset_0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <Link href="/" className="focus-ring flex items-center gap-2.5 rounded-lg" aria-label="SwiftVult home">
          <LogoMark tone="light" />
          <span className="font-display text-[19px] font-bold tracking-[-0.03em] text-white">SwiftVult</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="focus-ring rounded-lg px-3 py-2 text-[14px] text-white/65 transition-colors hover:text-white">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1.5 lg:flex">
          <Link href="/login" className="focus-ring rounded-xl px-3.5 py-2 font-display text-[14px] font-medium text-white/85 hover:text-white">Sign in</Link>
          <Link href="/register" className="focus-ring rounded-xl bg-white px-4 py-2.5 font-display text-[14px] font-semibold text-[var(--color-ink)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
            Create account
          </Link>
        </div>

        <button
          type="button"
          className="focus-ring grid h-10 w-10 place-items-center rounded-xl text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl origin-top rounded-2xl bg-[rgba(12,13,40,0.94)] p-3 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl lg:hidden"
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-[15px] text-white/85 hover:bg-white/5">{l.label}</a>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link href="/login" className="rounded-xl py-3 text-center text-[14px] font-medium text-white ring-1 ring-white/15">Sign in</Link>
              <Link href="/register" className="rounded-xl bg-white py-3 text-center text-[14px] font-semibold text-[var(--color-ink)]">Create account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
