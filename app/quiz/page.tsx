"use client"

import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

type Question = {
  id: string
  question: string
  options: string[]
}

type LeaderboardRow = { username: string; score: number; date: string }

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function QuizPage() {
  const { data: questions } = useSWR<Question[]>("/api/quiz/questions", fetcher)
  const { data: leaderboard, mutate: mutateLeaderboard } = useSWR<LeaderboardRow[]>("/api/quiz/leaderboard", fetcher)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [username, setUsername] = useState("")

  const onSelect = (qid: string, opt: string) => {
    setAnswers((p) => ({ ...p, [qid]: opt }))
  }

  const submit = async () => {
    const res = await fetch("/api/quiz/submit", {
      method: "POST",
      body: JSON.stringify({ username, answers }),
    })
    if (res.ok) {
      await mutateLeaderboard()
      alert("Submitted! Check the leaderboard below.")
    } else {
      alert("Submit failed.")
    }
  }

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 space-y-8">
        <h1 className="text-3xl font-semibold">Astronaut Training Quiz</h1>

        <Card>
          <CardHeader>
            <CardTitle>Enter your callsign</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <Input placeholder="e.g. Orion" value={username} onChange={(e) => setUsername(e.target.value)} />
            <Button onClick={submit} disabled={!username || !questions?.length}>
              Submit Answers
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {questions?.map((q) => (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle className="text-base">{q.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((o) => {
                    const selected = answers[q.id] === o
                    return (
                      <Button key={o} variant={selected ? "default" : "outline"} onClick={() => onSelect(q.id, o)}>
                        {o}
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Leaderboard</h2>
          <div className="rounded-lg border">
            <div className="grid grid-cols-3 gap-2 border-b px-3 py-2 text-sm text-muted-foreground">
              <div>Username</div>
              <div>Score</div>
              <div>Date</div>
            </div>
            {leaderboard?.map((row, i) => (
              <div key={i} className="grid grid-cols-3 gap-2 px-3 py-2 text-sm">
                <div>{row.username}</div>
                <div>{row.score}</div>
                <div>{new Date(row.date).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
