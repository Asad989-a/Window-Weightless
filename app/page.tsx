"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ParticleBackground } from "@/components/particle-background"
import { TTSNarrator } from "@/components/tts-narrator"
import { NASAAPOD } from "@/components/nasa-apod"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="relative min-h-dvh flex flex-col bg-background">
      <ParticleBackground />
      <SiteHeader />
      <main className="flex-1">
        <section className="relative z-10 mx-auto max-w-6xl px-4 py-12 md:py-20">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-pretty text-4xl font-semibold tracking-tight md:text-5xl">
                Window Weightless – The Astronaut Experience
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Train like an astronaut with a 360° ISS panorama, Neutral Buoyancy Lab simulator, AI-guided narration,
                quizzes, and a progress dashboard. Voice commands supported.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/panorama">Enter 360° ISS View</Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/nbl">Neutral Buoyancy Lab</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/quiz">Take Quiz</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/gallery">Gallery</Link>
                </Button>
              </div>
              <div className="pt-2">
                <TTSNarrator text="Welcome to Window Weightless. Begin your astronaut training with the 360-degree panorama or dive into the Neutral Buoyancy Lab. Use your voice to navigate by saying, go to dashboard, open quiz, or view gallery." />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.975 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-lg border bg-card"
            >
              <NASAAPOD />
            </motion.div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <FeatureCard title="AI Voice Guide" desc="Hands-free narration for training steps." />
            <FeatureCard title="Voice Commands" desc="Say 'open quiz' or 'go to dashboard'." />
            <FeatureCard title="Dark/Light Mode" desc="Comfortable visuals in any environment." />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  )
}
