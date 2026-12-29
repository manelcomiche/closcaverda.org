"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Play } from "lucide-react"

// The popup brings framer-motion with it: fetch it when the visitor reaches for the button, not with the page.
const preloadPopup = () => {
  import("@/components/youtube-popup").catch(() => {}) // the click tries again
}
const YoutubePopup = dynamic(() => import("@/components/youtube-popup"))

export default function VideoButton({ videoId, className = "" }: { videoId: string; className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onPointerEnter={preloadPopup}
        onFocus={preloadPopup}
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline ${className}`}
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-current">
          <Play className="h-4 w-4 translate-x-px" fill="currentColor" />
        </span>
        Mira el vídeo del projecte
      </button>
      {open && <YoutubePopup videoId={videoId} onClose={() => setOpen(false)} />}
    </>
  )
}
