"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function PanoramaViewer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000)
    camera.position.set(0, 0, 0.1)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const loader = new THREE.TextureLoader()
    const image = new Image()
    image.crossOrigin = "anonymous" // required by instructions
    image.src = "/images/panorama.jpg"
    const texture = loader.load(image.src)
    texture.colorSpace = THREE.SRGBColorSpace

    const geometry = new THREE.SphereGeometry(50, 60, 40)
    geometry.scale(-1, 1, 1) // invert normals for inside view
    const material = new THREE.MeshBasicMaterial({ map: texture })
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    let isDown = false
    let lon = 0,
      lat = 0
    let phi = 0,
      theta = 0
    let onPointerDownPointerX = 0,
      onPointerDownPointerY = 0
    let onPointerDownLon = 0,
      onPointerDownLat = 0

    const onPointerDown = (event: PointerEvent) => {
      isDown = true
      onPointerDownPointerX = event.clientX
      onPointerDownPointerY = event.clientY
      onPointerDownLon = lon
      onPointerDownLat = lat(event.target as HTMLElement).setPointerCapture(event.pointerId)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (isDown) {
        lon = (onPointerDownPointerX - event.clientX) * 0.1 + onPointerDownLon
        lat = (event.clientY - onPointerDownPointerY) * 0.1 + onPointerDownLat
      }
    }
    const onPointerUp = (event: PointerEvent) => {
      isDown = false
      try {
        ;(event.target as HTMLElement).releasePointerCapture(event.pointerId)
      } catch {}
    }

    const onWheel = (event: WheelEvent) => {
      const fov = camera.fov + event.deltaY * 0.05
      camera.fov = THREE.MathUtils.clamp(fov, 30, 90)
      camera.updateProjectionMatrix()
    }

    mount.addEventListener("pointerdown", onPointerDown)
    mount.addEventListener("pointermove", onPointerMove)
    mount.addEventListener("pointerup", onPointerUp)
    mount.addEventListener("wheel", onWheel, { passive: true })

    const onResize = () => {
      if (!rendererRef.current) return
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      rendererRef.current.setSize(w, h)
    }
    const tick = () => {
      lat = Math.max(-85, Math.min(85, lat))
      phi = THREE.MathUtils.degToRad(90 - lat)
      theta = THREE.MathUtils.degToRad(lon)
      camera.target = new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta))
      camera.lookAt(camera.target)
      renderer.render(scene, camera)
      requestAnimationFrame(tick)
    }

    onResize()
    window.addEventListener("resize", onResize)
    tick()

    return () => {
      window.removeEventListener("resize", onResize)
      mount.removeEventListener("pointerdown", onPointerDown)
      mount.removeEventListener("pointermove", onPointerMove)
      mount.removeEventListener("pointerup", onPointerUp)
      mount.removeEventListener("wheel", onWheel)
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
      mount.innerHTML = ""
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="relative h-[60vh] w-full overflow-hidden rounded-lg border bg-card"
      role="img"
      aria-label="360 degree view from the International Space Station"
    />
  )
}
