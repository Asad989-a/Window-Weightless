"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { VoiceNavigator } from "@/components/voice-navigator"

const links = [
  { href: "/", label: "Home" },
  { href: "/panorama", label: "Panorama" },
  { href: "/nbl", label: "NBL" },
  { href: "/quiz", label: "Quiz" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/gallery", label: "Gallery" },
  { href: "/admin", label: "Admin" },
]

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">
          Window Weightless
        </Link>
        <nav className="hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors hover:text-primary ${pathname === l.href ? "text-primary" : "text-muted-foreground"}`}
              aria-current={pathname === l.href ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <VoiceNavigator />
          <ThemeToggle />
          <Button asChild size="sm" variant="outline">
            <Link href="/auth">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
