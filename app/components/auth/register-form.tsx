"use client"

import Link from "next/link"
import { useCallback, useState, type FormEvent } from "react"
import { useSearchParams } from "next/navigation"
import { Gift, Mail, UserRound } from "lucide-react"
import { Field, GoogleButton, OrDivider, PasswordField, StrengthMeter, SubmitButton, isEmail, passwordScore } from "./fields"
import { DevNotice, type NoticeKind } from "./dev-notice"

type Errors = Partial<Record<"name" | "email" | "password" | "terms", string>>

export function RegisterForm() {
  const params = useSearchParams()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  // Prefill from ?ref= links (ReferralCapture also stores it for later).
  const [referral, setReferral] = useState(() => (params.get("ref") ?? "").toUpperCase())
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<NoticeKind | null>(null)
  const close = useCallback(() => setNotice(null), [])

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (name.trim().length < 2) next.name = "Enter your full name."
    if (!email.trim()) next.email = "Enter your email address."
    else if (!isEmail(email)) next.email = "That email doesn't look right. Check for typos."
    if (password.length < 8) next.password = "Use at least 8 characters."
    else if (passwordScore(password) < 2) next.password = "Add a number, a symbol or mixed case to make it stronger."
    if (!terms) next.terms = "Accept the terms to continue."
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setPassword("")
      setNotice("register")
    }, 1000)
  }

  return (
    <>
      <h1 className="font-display text-[32px] font-bold leading-tight tracking-[-0.035em]">Create your account</h1>
      <p className="mt-1.5 text-[14px] text-[var(--color-ink)]/60">One Naira wallet for numbers, eSIMs, gift cards and bills.</p>

      <div className="mt-8">
        <GoogleButton label="Sign up with Google" onClick={() => setNotice("google")} />
      </div>
      <OrDivider />

      <form onSubmit={submit} noValidate className="space-y-4">
        <Field
          label="Full name"
          icon={UserRound}
          name="name"
          autoComplete="name"
          placeholder="Ada Okafor"
          value={name}
          onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })) }}
          error={errors.name}
        />
        <Field
          label="Email"
          icon={Mail}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((x) => ({ ...x, email: undefined })) }}
          error={errors.email}
        />
        <PasswordField
          label="Password"
          name="new-password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((x) => ({ ...x, password: undefined })) }}
          error={errors.password}
          hint={<StrengthMeter password={password} />}
        />
        <Field
          label="Referral code"
          icon={Gift}
          name="referral"
          autoComplete="off"
          autoCapitalize="characters"
          placeholder="Optional"
          value={referral}
          onChange={(e) => setReferral(e.target.value.toUpperCase().replace(/\s/g, ""))}
          hint={referral ? "Your friend's code will be applied to your first order." : undefined}
          labelAction={<span className="text-[12px] text-[var(--color-ink)]/45">Optional</span>}
        />

        <div className="pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[var(--color-ink)]/70">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => { setTerms(e.target.checked); setErrors((x) => ({ ...x, terms: undefined })) }}
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="focus-ring mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[var(--color-ink)]"
            />
            <span>I agree to SwiftVult&apos;s Terms of Service and Privacy Policy.</span>
          </label>
          {errors.terms && <p id="terms-error" className="mt-1.5 pl-[26px] text-[12px] text-[#D92D20]">{errors.terms}</p>}
        </div>

        <div className="pt-2">
          <SubmitButton loading={loading} loadingText="Creating your account…">Create account</SubmitButton>
        </div>
      </form>

      <p className="mt-8 text-center text-[13px] text-[var(--color-ink)]/60">
        Already have an account?{" "}
        <Link href="/login" className="focus-ring rounded font-semibold text-[var(--color-ink)] underline-offset-2 hover:underline">
          Sign in
        </Link>
      </p>

      <DevNotice kind={notice} onClose={close} />
    </>
  )
}
