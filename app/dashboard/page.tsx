import { cookies } from "next/headers"
import Link from "next/link"

export default async function DashboardPage() {
  const token = cookies().get("jwt")?.value
  let user: { username: string; admin?: boolean } | null = null
  if (token) {
    try {
      // lightweight decode (header.payload.sig); we trust server issued
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString())
      user = { username: payload.username, admin: payload.admin }
    } catch {}
  }

  const leaderboard = await fetch(`${process.env.NEXT_PUBLIC_V0_BASE_URL || ""}/api/quiz/leaderboard`, {
    // Next.js will resolve relative fetches; fallback for SSR preview
    cache: "no-store",
  }).then((r) => r.json())

  const meScore = user ? (leaderboard.find((r: any) => r.username === user!.username)?.score ?? 0) : 0

  const achievements = [
    { name: "First EVA Briefing", unlocked: meScore >= 1 },
    { name: "Panorama Explorer", unlocked: true },
    { name: "NBL Trainee", unlocked: true },
    { name: "Quiz Cadet", unlocked: meScore >= 2 },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      {user ? (
        <p className="mt-2 text-muted-foreground">Welcome back, {user.username}.</p>
      ) : (
        <p className="mt-2 text-muted-foreground">
          You are not signed in.{" "}
          <Link href="/auth" className="text-primary underline">
            Sign in
          </Link>
        </p>
      )}

      <section className="mt-6">
        <h2 className="text-xl font-semibold">Achievements</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {achievements.map((a) => (
            <div key={a.name} className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <span>{a.name}</span>
                <span className={a.unlocked ? "text-primary" : "text-muted-foreground"}>
                  {a.unlocked ? "Unlocked" : "Locked"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
