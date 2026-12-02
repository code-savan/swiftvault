import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { ClerkProvider } from "@clerk/nextjs";


const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://swiftvult.com'

export const metadata: Metadata = {
  title: {
    default: "SwiftVult: verification numbers, eSIMs, gift cards and bills, paid in Naira",
    template: "%s | SwiftVult",
  },
  description:
    "SwiftVult is one Naira wallet for OTP verification numbers, travel eSIMs, Netflix, Spotify and Apple gift cards, airtime, data and bills. Top up by bank transfer. No dollar card needed. Opening soon.",
  keywords: [
    "Nigeria digital vault",
    "OTP verification Nigeria",
    "virtual number Nigeria",
    "eSIM Nigeria",
    "pay Netflix in Naira",
    "buy airtime and data",
    "electricity token online",
    "Naira payments",
    "virtual numbers",
    "SwiftVult",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SwiftVult — Nigeria's Digital Vault",
    description:
      "Verification numbers, travel eSIMs, gift cards and bills, all from one Naira wallet. Opening soon.",
    url: "/",
    siteName: "SwiftVult",
    type: "website",
    locale: "en_NG",
    images: [
      {
        url: "/link-preview.png",
        width: 1200,
        height: 630,
        alt: "SwiftVult — Nigeria's Digital Vault",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SwiftVult — Nigeria's Digital Vault",
    description:
      "Verification numbers, travel eSIMs, gift cards and bills, all from one Naira wallet. Opening soon.",
    images: ["/link-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClerkProvider
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-semibold rounded-lg text-sm transition-all",
              formFieldInput:
                "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-primary)] rounded-lg focus:ring-2 focus:ring-[var(--color-accent)] transition-all placeholder:text-[var(--color-text-muted)]",
              card: "bg-transparent shadow-none border-0",
              headerTitle: "text-[28px] font-bold text-[var(--color-text-primary)]",
              headerSubtitle: "text-sm text-[var(--color-text-secondary)]",
              socialButtonsBlockButton:
                "border border-[var(--color-border)] rounded-lg text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-all",
              dividerLine: "bg-[var(--color-border)]",
              dividerText: "text-[var(--color-text-muted)] bg-[var(--color-surface)]",
              formFieldLabel: "text-[var(--color-text-primary)] text-[13px] font-medium",
              footerActionLink: "text-[var(--color-accent)] font-medium hover:underline",
              formFieldAction: "text-[var(--color-accent)] text-xs font-medium hover:underline",
            },
          }}
        >
          {children}
        </ClerkProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
