import { NextResponse } from "next/server"
import { getStore } from "../store"

export async function POST(req: Request) {
  const { name, message } = await req.json()
  if (!message) return NextResponse.json({ error: "message required" }, { status: 400 })
  const store = getStore()
  const entry = {
    id: Math.random().toString(36).slice(2),
    name: name || "Anonymous",
    message,
    date: new Date().toISOString(),
  }
  store.feedback.unshift(entry)
  return NextResponse.json({ ok: true })
}

export async function GET() {
  const store = getStore()
  return NextResponse.json(store.feedback)
}
