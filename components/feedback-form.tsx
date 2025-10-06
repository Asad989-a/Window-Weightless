"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function FeedbackForm() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setLoading(true)
    const res = await fetch("/api/feedback", {
      method: "POST",
      body: JSON.stringify({ name, message }),
    })
    setLoading(false)
    if (res.ok) {
      setName("")
      setMessage("")
      alert("Thanks for your feedback!")
    } else {
      alert("Submit failed.")
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-2">
        <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <Textarea
          placeholder="Share your thoughts…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </div>
      <Button onClick={submit} disabled={loading || !message}>
        {loading ? "Submitting…" : "Submit Feedback"}
      </Button>
    </div>
  )
}
