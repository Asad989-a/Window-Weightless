import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const token = cookies().get("jwt")?.value
  let isAdmin = false
  if (token) {
    try {
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString())
      isAdmin = !!payload.admin
    } catch {}
  }
  if (!isAdmin) redirect("/auth?unauthorized=1")

  const [feedback, leaderboard] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_V0_BASE_URL || ""}/api/feedback`, { cache: "no-store" }).then((r) => r.json()),
    fetch(`${process.env.NEXT_PUBLIC_V0_BASE_URL || ""}/api/quiz/leaderboard`, { cache: "no-store" }).then((r) =>
      r.json(),
    ),
  ])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold">Admin Panel</h1>
      <section className="mt-6">
        <h2 className="text-xl font-semibold">Feedback</h2>
        <div className="mt-2 rounded-lg border">
          {feedback.map((f: any) => (
            <div key={f.id} className="border-b p-3 text-sm">
              <div className="font-medium">{f.name}</div>
              <div className="text-muted-foreground">{f.message}</div>
              <div className="text-xs text-muted-foreground">{new Date(f.date).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Leaderboard</h2>
        <div className="mt-2 rounded-lg border">
          {leaderboard.map((r: any, i: number) => (
            <div key={i} className="grid grid-cols-3 gap-2 px-3 py-2 text-sm">
              <div>{r.username}</div>
              <div>{r.score}</div>
              <div>{new Date(r.date).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
