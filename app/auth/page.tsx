"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AuthPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [mode, setMode] = useState<"login" | "register">("login")
  const router = useRouter()
  const params = useSearchParams()
  const unauthorized = params.get("unauthorized")

  const submit = async () => {
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    })
    if (res.ok) {
      router.push("/dashboard")
    } else {
      alert("Auth failed")
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>{mode === "login" ? "Sign In" : "Create Account"}</CardTitle>
          {unauthorized ? <p className="text-sm text-destructive">Admin only area.</p> : null}
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <Button onClick={submit}>{mode === "login" ? "Sign In" : "Sign Up"}</Button>
            <Button variant="ghost" onClick={() => setMode(mode === "login" ? "register" : "login")}>
              {mode === "login" ? "Need an account?" : "Have an account?"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Demo note: The first registered user will receive admin privileges.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
