import { NextResponse } from "next/server"
import { getStore } from "../../store"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function POST(req: Request) {
  const { username, password } = await req.json()
  if (!username || !password) return NextResponse.json({ error: "missing" }, { status: 400 })
  const store = getStore()
  if (store.users.find((u) => u.username === username)) {
    return NextResponse.json({ error: "exists" }, { status: 409 })
  }
  const passwordHash = await bcrypt.hash(password, 10)
  const admin = store.users.length === 0 // first user is admin
  const user = { id: Math.random().toString(36).slice(2), username, passwordHash, admin }
  store.users.push(user)
  const token = jwt.sign({ sub: user.id, username, admin }, process.env.JWT_SECRET || "devsecret", { expiresIn: "7d" })
  const res = NextResponse.json({ ok: true })
  res.cookies.set("jwt", token, { httpOnly: true, secure: true, sameSite: "lax", path: "/" })
  return res
}
