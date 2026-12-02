"use client"

import { MotionConfig } from "framer-motion"
import type { ReactNode } from "react"

/** Honours the visitor's reduced-motion setting for every framer-motion animation on the page. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
