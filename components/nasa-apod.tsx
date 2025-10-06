"use client"

import useSWR from "swr"
import Image from "next/image"

type APOD = {
  title: string
  url: string
  hdurl?: string
  explanation: string
  media_type: "image" | "video"
  date: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function NASAAPOD() {
  const { data, error, isLoading } = useSWR<APOD>("/api/nasa/apod", fetcher)

  if (isLoading) return <div className="p-4">Loading NASA APOD…</div>
  if (error || !data) return <div className="p-4">Failed to load APOD.</div>

  const imgUrl = data.media_type === "image" ? data.hdurl || data.url : undefined

  return (
    <div className="flex flex-col gap-3 p-4">
      <h3 className="text-lg font-semibold">Astronomy Picture of the Day</h3>
      {imgUrl ? (
        <Image
          src={imgUrl || "/placeholder.svg"}
          alt={data.title}
          width={1200}
          height={800}
          className="h-auto w-full rounded-md border"
        />
      ) : (
        <a className="text-primary underline" href={data.url} target="_blank" rel="noreferrer">
          View APOD Video
        </a>
      )}
      <p className="text-sm text-muted-foreground leading-relaxed">{data.explanation}</p>
      <p className="text-xs text-muted-foreground">Date: {data.date}</p>
    </div>
  )
}
