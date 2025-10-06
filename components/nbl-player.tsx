"use client"

import { motion } from "framer-motion"

export function NBLPlayer() {
  return (
    <div className="relative overflow-hidden rounded-lg border bg-card">
      <video
        src="/videos/nbl-demo.mp4"
        className="block h-auto w-full"
        controls
        aria-label="Neutral Buoyancy Lab training video"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="pointer-events-none absolute bottom-4 left-4 rounded-md bg-background/70 px-3 py-2 text-sm text-foreground shadow"
      >
        Maintain neutral buoyancy. Keep visual on the handrail. Proceed to task B.
      </motion.div>
    </div>
  )
}
