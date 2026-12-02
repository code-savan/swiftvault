"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { X } from "lucide-react"
import { LogoMark } from "@/app/components/landing/logo"
import { progress, stageLabel } from "@/app/components/landing/progress-data"
import { cn } from "@/app/lib/utils"

export type NoticeKind = "login" | "register" | "google" | "reset"

const copy: Record<NoticeKind, { title: string; body: string }> = {
  register: {
    title: "Accounts aren't open yet",
    body: "SwiftVult is still being built, so we can't create your account today. Nothing you typed was saved or sent anywhere.",
  },
  login: {
    title: "Sign-in isn't open yet",
    body: "SwiftVult is still being built, so there are no accounts to sign in to yet. Nothing you typed was saved or sent anywhere.",
  },
  google: {
    title: "Google sign-in isn't open yet",
    body: "SwiftVult is still being built. Google sign-in will work from the day accounts open.",
  },
  reset: {
    title: "Password reset isn't open yet",
    body: "SwiftVult is still being built, so there are no passwords to reset yet. Nothing you typed was saved or sent anywhere.",
  },
}

export function DevNotice({ kind, onClose }: { kind: NoticeKind | null; onClose: () => void }) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!kind) return
    lastFocus.current = document.activeElement as HTMLElement
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      lastFocus.current?.focus()
    }
  }, [kind, onClose])

  const c = kind ? copy[kind] : null

  return (
    <AnimatePresence>
      {kind && c && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-ink)]/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dev-notice-title"
            aria-describedby="dev-notice-body"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="relative w-full max-w-[440px] rounded-[24px] bg-white p-6 shadow-[0_30px_80px_-20px_rgba(20,22,63,0.45)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="focus-ring absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-[var(--color-ink)]/45 hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)]"
            >
              <X className="h-4 w-4" />
            </button>

            <LogoMark className="h-10 w-10" />
            <h2 id="dev-notice-title" className="mt-5 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-[var(--color-ink)]">
              {c.title}
            </h2>
            <p id="dev-notice-body" className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink)]/65">
              {c.body}
            </p>

            <div className="mt-5 rounded-2xl bg-[var(--color-paper)] p-4">
              <p className="text-[12px] font-medium text-[var(--color-ink)]/60">Where we are</p>
              <ul className="mt-2.5 space-y-2">
                {progress.map((p) => (
                  <li key={p.name} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-[var(--color-ink)]">{p.name}</span>
                    <span className={cn("inline-flex shrink-0 items-center gap-1.5 text-[12px]", p.stage === "testing" ? "text-[#0B7A47]" : "text-[#8A5A00]")}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", p.stage === "testing" ? "bg-[var(--color-live)]" : "bg-[#F5A524]")} />
                      {stageLabel[p.stage]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
              <Link
                href="/#progress"
                className="focus-ring inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-[var(--color-ink)]/15 text-[14px] font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]/35 font-display tracking-[-0.01em]"
              >
                See what&apos;s coming
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="focus-ring inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[var(--color-ink)] text-[14px] font-semibold text-white hover:bg-[var(--color-ink-2)] font-display tracking-[-0.01em]"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
