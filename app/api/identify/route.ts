import { NextRequest, NextResponse } from 'next/server'
import { identifyObject } from '@/lib/claude'

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'API key not configured.' }, { status: 500 })
  }

  let body: { imageBase64?: string; mimeType?: string; targetLanguage?: string; objectLabel?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { imageBase64, mimeType, targetLanguage, objectLabel } = body
  if (!imageBase64 || !mimeType || !targetLanguage) {
    return NextResponse.json(
      { error: 'Missing required fields: imageBase64, mimeType, targetLanguage.' },
      { status: 400 },
    )
  }

  try {
    const result = await identifyObject(imageBase64, mimeType, targetLanguage, objectLabel)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[/api/identify] Error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 422 },
    )
  }
}
