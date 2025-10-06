"use client"

import { Button } from "@/components/ui/button"
import { useCallback, useEffect, useRef, useState } from "react"

export function TTSNarrator({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false)
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null)
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window

  const start = useCallback(() => {
    if (!canSpeak) return
    if (speaking) return
    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = 1.02
    utter.pitch = 1.0
    utter.onend = () => setSpeaking(false)
    utter.onerror = () => setSpeaking(false)
    utterRef.current = utter
    window.speechSynthesis.speak(utter)
    setSpeaking(true)
  }, [text, canSpeak, speaking])

  const stop = useCallback(() => {
    if (!canSpeak) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [canSpeak])

  useEffect(() => {
    return () => {
      if (canSpeak) window.speechSynthesis.cancel()
    }
  }, [canSpeak])

  if (!canSpeak) return null

  return (
    <div className="flex items-center gap-2">
      <Button size="sm" onClick={start} disabled={speaking}>
        Play Guide
      </Button>
      <Button size="sm" variant="outline" onClick={stop} disabled={!speaking}>
        Stop
      </Button>
    </div>
  )
}
