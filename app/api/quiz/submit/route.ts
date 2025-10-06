import { NextResponse } from "next/server"
import { getStore } from "../../store"

export async function POST(req: Request) {
  const { username, answers } = await req.json()
  if (!username || typeof answers !== "object") {
    return NextResponse.json({ error: "bad request" }, { status: 400 })
  }
  // Answers must match our questions set
  const correct: Record<string, string> = {
    q1: "Neutral Buoyancy Lab",
    q2: "Cupola",
    q3: "Neutral buoyancy",
  }
  let score = 0
  Object.keys(correct).forEach((k) => {
    if (answers?.[k] === correct[k]) score += 1
  })
  const store = getStore()
  const row = { username, score, date: new Date().toISOString() }
  store.leaderboard.unshift(row)
  store.leaderboard = store.leaderboard.slice(0, 25)
  return NextResponse.json({ ok: true, score })
}
