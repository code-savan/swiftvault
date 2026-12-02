import { currentUserId } from '@/app/lib/clerk/server'
import { redirect } from 'next/navigation'
import { MotionRoot } from '@/app/components/landing/motion-root'
import { DevBanner, SiteNav } from '@/app/components/landing/site-nav'
import { Hero, WalletShowcase } from '@/app/components/landing/hero'
import { Story } from '@/app/components/landing/story'
import { Bento } from '@/app/components/landing/bento'
import { Moment } from '@/app/components/landing/moment'
import { Trust } from '@/app/components/landing/trust'
import { Pricing, Roadmap, Faq, FinalCta, SiteFooter } from '@/app/components/landing/sections'

export default async function LandingPage() {
  const userId = await currentUserId()

  if (userId) {
    redirect('/dashboard')
  }

  return (
    <MotionRoot>
      <div className="font-body min-h-screen bg-[var(--color-night)] text-[var(--color-ink)]">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-[14px]">
          Skip to content
        </a>
        <DevBanner />
        <SiteNav />
        <main id="main">
          <Hero />
          <WalletShowcase />
          <Story />
          <Moment />
          <Bento />
          <Trust />
          <Pricing />
          <Roadmap />
          <Faq />
          <FinalCta />
        </main>
        <SiteFooter />
      </div>
    </MotionRoot>
  )
}
