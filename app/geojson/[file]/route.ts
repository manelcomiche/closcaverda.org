import { turtles } from "@/data/turtles"
import { publicTrack } from "@/lib/tracks"

// Static /geojson/<turtle>.geojson files for the live map, cut down at build time from data/tracks.
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return turtles.map((turtle) => ({ file: `${turtle.slug}.geojson` }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const track = publicTrack(file.replace(/\.geojson$/, ""))
  return track ? Response.json(track) : new Response(null, { status: 404 })
}
