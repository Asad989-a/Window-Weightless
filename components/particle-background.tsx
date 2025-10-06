"use client"

import { useEffect, useRef } from "react"

export function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    const DPR = Math.min(2, window.devicePixelRatio || 1)
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      s: Math.random() * 1.2 + 0.2,
    }))

    const resize = () => {
      canvas.width = canvas.clientWidth * DPR
      canvas.height = canvas.clientHeight * DPR
    }
    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim()
      for (const star of stars) {
        star.y += 0.0006 + star.z * 0.001
        if (star.y > 1) star.y = 0
        const x = star.x * canvas.width
        const y = star.y * canvas.height
        ctx.globalAlpha = 0.35 + star.z * 0.65
        ctx.beginPath()
        ctx.arc(x, y, star.s * DPR, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    const onResize = () => {
      resize()
    }
    resize()
    draw()
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-40" aria-hidden="true" />
  )
}
