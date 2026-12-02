"use client"

import Link from "next/link"
import { useCallback, useState, type FormEvent } from "react"
import { Mail } from "lucide-react"
import { Field, GoogleButton, OrDivider, PasswordField, SubmitButton, isEmail } from "./fields"
import { DevNotice, type NoticeKind } from "./dev-notice"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<NoticeKind | null>(null)
  const close = useCallback(() => setNotice(null), [])

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!email.trim()) next.email = "Enter your email address."
    else if (!isEmail(email)) next.email = "That email doesn't look right. Check for typos."
    if (!password) next.password = "Enter your password."
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setPassword("")
      setNotice("login")
    }, 900)
  }

  return (
    <>
      <h1 className="font-display text-[32px] font-bold leading-tight tracking-[-0.035em]">Welcome back</h1>
      <p className="mt-1.5 text-[14px] text-[var(--color-ink)]/60">Sign in to your SwiftVult wallet.</p>

      <div className="mt-8">
        <GoogleButton label="Continue with Google" onClick={() => setNotice("google")} />
      </div>
      <OrDivider />

      <form onSubmit={submit} noValidate className="space-y-4">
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
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((x) => ({ ...x, password: undefined })) }}
          error={errors.password}
          labelAction={
            <Link href="/forgot-password" className="focus-ring rounded text-[12px] font-medium text-[var(--color-ink)]/65 underline-offset-2 hover:text-[var(--color-ink)] hover:underline">
              Forgot password?
            </Link>
          }
        />

        <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-[var(--color-ink)]/70">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="focus-ring h-4 w-4 cursor-pointer rounded accent-[var(--color-ink)]"
          />
          Keep me signed in on this device
        </label>

        <div className="pt-2">
          <SubmitButton loading={loading} loadingText="Signing in…">Sign in</SubmitButton>
        </div>
      </form>

      <p className="mt-8 text-center text-[13px] text-[var(--color-ink)]/60">
        New to SwiftVult?{" "}
        <Link href="/register" className="focus-ring rounded font-semibold text-[var(--color-ink)] underline-offset-2 hover:underline">
          Create an account
        </Link>
      </p>

      <DevNotice kind={notice} onClose={close} />
    </>
  )
}
