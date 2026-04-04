import { NextRequest, NextResponse } from 'next/server'
import { detectObjects } from '@/lib/claude'

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'API key not configured.' }, { status: 500 })
  }

  let body: { imageBase64?: string; mimeType?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { imageBase64, mimeType } = body
  if (!imageBase64 || !mimeType) {
    return NextResponse.json({ error: 'Missing imageBase64 or mimeType.' }, { status: 400 })
  }

  try {
    const objects = await detectObjects(imageBase64, mimeType)
    return NextResponse.json({ objects })
  } catch (err) {
    console.error('[/api/detect] Error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 422 },
    )
  }
}
