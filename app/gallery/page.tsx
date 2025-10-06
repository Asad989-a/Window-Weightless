"use client"

import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const imgs = [
  { src: "/images/iss-interior.jpg", alt: "ISS Interior" },
  { src: "/images/astronaut-training.jpg", alt: "Astronaut Training" },
  { src: "/images/earth-view.jpg", alt: "Earth View" },
  { src: "/images/zero-gravity.jpg", alt: "Zero Gravity" },
  { src: "/images/nasa-logo.jpg", alt: "NASA Logo" },
  { src: "/images/stars-bg.jpg", alt: "Stars Background" },
  { src: "/images/team.jpg", alt: "Team" },
]

export default function GalleryPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="mb-6 text-3xl font-semibold">Gallery</h1>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {imgs.map((i) => (
            <div key={i.src} className="overflow-hidden rounded-lg border">
              <Image
                src={i.src || "/placeholder.svg"}
                alt={i.alt}
                width={1200}
                height={800}
                className="h-auto w-full"
              />
            </div>
          ))}
        </div>
        <div className="mt-8">
          <video
            src="/videos/nbl-demo.mp4"
            controls
            className="w-full rounded-lg border"
            aria-label="Neutral Buoyancy Lab demo video"
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
