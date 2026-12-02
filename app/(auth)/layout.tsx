import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Logo } from "@/app/components/landing/logo"
import { AuthShowcase } from "@/app/components/auth/auth-showcase"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-body grid min-h-screen bg-white text-[var(--color-ink)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14">
        <header className="flex items-center justify-between">
          <Logo />
          <Link href="/" className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] text-[var(--color-ink)]/60 hover:text-[var(--color-ink)]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[400px]">
            <div id="clerk-captcha" />
            {children}
          </div>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--color-ink)]/50">
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5A524]" aria-hidden="true" />
            SwiftVult is in development. Accounts open soon.
          </p>
          <p>© {new Date().getFullYear()} SwiftVult</p>
        </footer>
      </div>

      <AuthShowcase />
    </div>
  )
}
