"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { NBLPlayer } from "@/components/nbl-player"
import { TTSNarrator } from "@/components/tts-narrator"

export default function NBLPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-3xl font-semibold">Neutral Buoyancy Lab</h1>
        <NBLPlayer />
        <TTSNarrator text="Observe the diver practicing EVA procedures in the Neutral Buoyancy Lab. Focus on steady breathing, tool management, and communication cadence." />
      </main>
      <SiteFooter />
    </div>
  )
}
