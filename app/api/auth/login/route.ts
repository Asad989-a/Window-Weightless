import { NextResponse } from "next/server"
import { getStore } from "../../store"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function POST(req: Request) {
  const { username, password } = await req.json()
  if (!username || !password) return NextResponse.json({ error: "missing" }, { status: 400 })
  const store = getStore()
  const user = store.users.find((u) => u.username === username)
  if (!user) return NextResponse.json({ error: "invalid" }, { status: 401 })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return NextResponse.json({ error: "invalid" }, { status: 401 })
  const token = jwt.sign({ sub: user.id, username, admin: user.admin }, process.env.JWT_SECRET || "devsecret", {
    expiresIn: "7d",
  })
  const res = NextResponse.json({ ok: true })
  res.cookies.set("jwt", token, { httpOnly: true, secure: true, sameSite: "lax", path: "/" })
  return res
}
