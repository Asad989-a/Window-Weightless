import { NextResponse } from "next/server"

export async function GET() {
  const keyEnv = process.env.NASA_API_KEY
  const primaryKey = keyEnv && keyEnv.trim() !== "" ? keyEnv : "DEMO_KEY"
  const urlFor = (k: string) => `https://api.nasa.gov/planetary/apod?thumbs=true&api_key=${k}`

  async function tryFetch(k: string) {
    const res = await fetch(urlFor(k), { next: { revalidate: 3600 } })
    let body: any = null
    try {
      body = await res.json()
    } catch {
      // ignore JSON parse errors (rare)
    }
    return { ok: res.ok, res, body }
  }

  let attempt = await tryFetch(primaryKey)

  // If the key is invalid, NASA returns 403 with error.code = "API_KEY_INVALID".
  if (!attempt.ok) {
    const invalidKey = attempt.res.status === 403 && attempt.body?.error?.code === "API_KEY_INVALID"

    if (invalidKey && primaryKey !== "DEMO_KEY") {
      console.log("[v0] NASA_API_KEY invalid; falling back to DEMO_KEY")
      attempt = await tryFetch("DEMO_KEY")
    }
  }

  if (!attempt.ok) {
    return NextResponse.json({ error: "failed", detail: attempt.body ?? null }, { status: attempt.res.status || 500 })
  }

  return NextResponse.json(attempt.body)
}
