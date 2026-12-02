"use client"

import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react"
import { Eye, EyeOff, Lock, type LucideIcon } from "lucide-react"
import { cn } from "@/app/lib/utils"

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  icon: LucideIcon
  error?: string
  hint?: ReactNode
  labelAction?: ReactNode
  trailing?: ReactNode
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, icon: Icon, error, hint, labelAction, trailing, className, id, ...props },
  ref
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={inputId} className="text-[13px] font-medium text-[var(--color-ink)]">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <Icon
          className={cn(
            "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2",
            error ? "text-[#D92D20]" : "text-[var(--color-ink)]/40"
          )}
          aria-hidden="true"
        />
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-11 w-full rounded-xl border bg-white pl-10 text-[14px] text-[var(--color-ink)] outline-none transition-[border-color,box-shadow]",
            "placeholder:text-[var(--color-ink)]/35",
            trailing ? "pr-11" : "pr-3.5",
            error
              ? "border-[#D92D20] focus:shadow-[0_0_0_4px_rgba(217,45,32,0.12)]"
              : "border-[var(--color-ink)]/15 hover:border-[var(--color-ink)]/30 focus:border-[var(--color-ink)] focus:shadow-[0_0_0_4px_rgba(20,22,63,0.08)]"
          )}
          {...props}
        />
        {trailing}
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 text-[12px] text-[#D92D20]">{error}</p>
      ) : hint ? (
        <div id={`${inputId}-hint`} className="mt-1.5 text-[12px] text-[var(--color-ink)]/55">{hint}</div>
      ) : null}
    </div>
  )
})

type PasswordProps = Omit<FieldProps, "icon" | "trailing" | "type">

export const PasswordField = forwardRef<HTMLInputElement, PasswordProps>(function PasswordField(props, ref) {
  const [shown, setShown] = useState(false)
  return (
    <Field
      ref={ref}
      {...props}
      icon={Lock}
      type={shown ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          className="focus-ring absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[var(--color-ink)]/45 transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)]"
        >
          {shown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  )
})

/** Scores 0–4: length, mixed case, a number, a symbol. */
export function passwordScore(pw: string) {
  if (!pw) return 0
  let score = pw.length >= 8 ? 1 : 0
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return pw.length < 8 ? Math.min(score, 1) : score
}

export function StrengthMeter({ password }: { password: string }) {
  const score = passwordScore(password)
  const labels = ["Use at least 8 characters", "Weak", "Fair", "Good", "Strong"]
  const colors = ["", "#D92D20", "#F5A524", "#12B76A", "#12B76A"]
  return (
    <div>
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="h-1 flex-1 rounded-full bg-[var(--color-ink)]/10 transition-colors"
            style={score >= i ? { background: colors[score] } : undefined}
          />
        ))}
      </div>
      <p className="mt-1.5">
        {password ? `${labels[score]}. ` : ""}
        {score < 4 ? "Mix upper and lower case, a number and a symbol." : "Nice, that's a solid password."}
      </p>
    </div>
  )
}

export function GoogleButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--color-ink)]/15 bg-white text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]/30 hover:bg-[var(--color-paper)] font-display tracking-[-0.01em]"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.81z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.92l-3.88-3c-1.07.72-2.45 1.15-4.05 1.15-3.12 0-5.76-2.1-6.7-4.94H1.3v3.1A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.3 14.29A7.2 7.2 0 0 1 4.92 12c0-.8.14-1.57.38-2.29v-3.1H1.3A12 12 0 0 0 0 12c0 1.94.46 3.77 1.3 5.39l4-3.1z" />
        <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.8l3.44-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.3 6.61l4 3.1C6.24 6.87 8.88 4.77 12 4.77z" />
      </svg>
      {label}
    </button>
  )
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-3 text-[12px] text-[var(--color-ink)]/45">
      <span className="h-px flex-1 bg-[var(--color-ink)]/10" />
      or with email
      <span className="h-px flex-1 bg-[var(--color-ink)]/10" />
    </div>
  )
}

export function SubmitButton({ loading, children, loadingText }: { loading: boolean; children: ReactNode; loadingText: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="focus-ring relative flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-ink)] text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-ink-2)] disabled:cursor-wait disabled:opacity-80 font-display tracking-[-0.01em]"
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {loading ? loadingText : children}
    </button>
  )
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
