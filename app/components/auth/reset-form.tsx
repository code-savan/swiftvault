"use client"

import Link from "next/link"
import { useCallback, useState, type FormEvent } from "react"
import { ArrowLeft, Mail } from "lucide-react"
import { Field, SubmitButton, isEmail } from "./fields"
import { DevNotice, type NoticeKind } from "./dev-notice"

export function ResetForm() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<NoticeKind | null>(null)
  const close = useCallback(() => setNotice(null), [])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return setError("Enter the email you signed up with.")
    if (!isEmail(email)) return setError("That email doesn't look right. Check for typos.")
    setError(undefined)
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setNotice("reset")
    }, 900)
  }

  return (
    <>
      <h1 className="font-display text-[32px] font-bold leading-tight tracking-[-0.035em]">Reset your password</h1>
      <p className="mt-1.5 text-[14px] text-[var(--color-ink)]/60">
        Enter your email and we&apos;ll send you a 6-digit code to set a new password.
      </p>

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <Field
          label="Email"
          icon={Mail}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError(undefined) }}
          error={error}
        />
        <SubmitButton loading={loading} loadingText="Sending code…">Send reset code</SubmitButton>
      </form>

      <Link href="/login" className="focus-ring mx-auto mt-8 flex w-fit items-center gap-1.5 rounded text-[13px] font-medium text-[var(--color-ink)]/65 hover:text-[var(--color-ink)]">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to sign in
      </Link>

      <DevNotice kind={notice} onClose={close} />
    </>
  )
}
