import { NextResponse } from "next/server"
import { getStore } from "../../store"

export async function GET() {
  const store = getStore()
  return NextResponse.json(store.leaderboard)
}
