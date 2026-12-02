import type { Metadata } from "next"
import { Suspense } from "react"
import ReferralCapture from "./ReferralCapture"
import { RegisterForm } from "@/app/components/auth/register-form"

export const metadata: Metadata = { title: "Create account" }

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <ReferralCapture />
      <RegisterForm />
    </Suspense>
  )
}
