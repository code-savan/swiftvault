export type Stage = "testing" | "building" | "planned"

export const stageLabel: Record<Stage, string> = {
  testing: "Private testing",
  building: "Building now",
  planned: "Up next",
}

/** The launch plan. Edit as work moves forward; the roadmap and the sign-up notice both read from here. */
export const phases: { when: string; title: string; stage: Stage; percent: number; items: string[]; color: string }[] = [
  { when: "Now", title: "Wallet and virtual numbers", stage: "testing", percent: 80, color: "#6C63FF", items: ["Paystack card and transfer top-ups", "Numbers for 500+ apps", "Automatic refunds"] },
  { when: "Next", title: "Airtime, data and bills", stage: "building", percent: 45, color: "#FFB020", items: ["All four networks", "DSTV, GOtv and StarTimes", "Tokens for all 11 DisCos"] },
  { when: "Then", title: "Travel eSIMs", stage: "building", percent: 30, color: "#1FB6E0", items: ["190+ countries", "QR and one-tap install", "Top-ups mid-trip"] },
  { when: "Then", title: "Gift cards", stage: "planned", percent: 15, color: "#FF4D8D", items: ["Netflix, Spotify, Apple", "PlayStation, Steam, Amazon", "Instant code delivery"] },
]

export const progress = phases.map((p) => ({ name: p.title, stage: p.stage, note: p.items.join(", ") }))
