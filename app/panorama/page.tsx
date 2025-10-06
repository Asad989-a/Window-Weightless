"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PanoramaViewer } from "@/components/panorama-viewer"
import { TTSNarrator } from "@/components/tts-narrator"

export default function PanoramaPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-3xl font-semibold">360° ISS Panorama</h1>
        <PanoramaViewer />
        <TTSNarrator text="Drag to look around the International Space Station view. Use your mouse wheel to zoom. Imagine performing maintenance on the Cupola module as Earth drifts by." />
      </main>
      <SiteFooter />
    </div>
  )
}
