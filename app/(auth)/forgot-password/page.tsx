import type { Metadata } from "next"
import { ResetForm } from "@/app/components/auth/reset-form"

export const metadata: Metadata = { title: "Reset password" }

export default function ForgotPasswordPage() {
  return <ResetForm />
}
