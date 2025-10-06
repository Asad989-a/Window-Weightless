"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const steps = [
  { title: "Orientation", desc: "Overview of ISS systems and safety." },
  { title: "Panorama Familiarization", desc: "Cupola observation and situational awareness." },
  { title: "NBL Basics", desc: "Neutral buoyancy, handrails, and movement." },
  { title: "EVA Procedures", desc: "Tool usage, comms cadence, and checklists." },
  { title: "Final Assessment", desc: "Quiz and performance review." },
]

export default function TrainingTimeline() {
  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-3xl font-semibold">Training Timeline</h1>
        <ol className="mt-6 space-y-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-lg border p-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </main>
      <SiteFooter />
    </div>
  )
}
