"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

declare global {
  interface Window {
    webkitSpeechRecognition?: any
    SpeechRecognition?: any
  }
}

export function VoiceNavigator() {
  const [active, setActive] = useState(false)
  const recRef = useRef<any>(null)
  const router = useRouter()

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return
    const rec = new SR()
    rec.lang = "en-US"
    rec.interimResults = false
    rec.continuous = true
    rec.onresult = (e: any) => {
      const last = e.results[e.results.length - 1]
      const text = last[0].transcript.toLowerCase().trim()
      if (text.includes("open quiz")) router.push("/quiz")
      else if (text.includes("go to dashboard")) router.push("/dashboard")
      else if (text.includes("show gallery") || text.includes("view gallery")) router.push("/gallery")
      else if (text.includes("panorama")) router.push("/panorama")
      else if (text.includes("home")) router.push("/")
    }
    recRef.current = rec
    return () => {
      try {
        rec.stop()
      } catch {}
    }
  }, [router])

  const toggle = () => {
    const rec = recRef.current as any
    if (!rec) return
    if (active) {
      rec.stop()
      setActive(false)
    } else {
      rec.start()
      setActive(true)
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={toggle} aria-pressed={active} aria-label="Toggle voice commands">
      {active ? "🎤 Listening" : "🎙️ Voice"}
    </Button>
  )
}
