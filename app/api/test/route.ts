import { NextResponse } from 'next/server'

export async function GET() {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return NextResponse.json({ status: 'error', reason: 'No API key found in environment' })

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 16,
        messages: [{ role: 'user', content: 'Reply with just: ok' }],
      }),
    })

    const data = await res.json()
    if (!res.ok) {
      return NextResponse.json({ status: 'error', httpStatus: res.status, detail: data?.error })
    }
    const text = data.content?.[0]?.text ?? '?'
    return NextResponse.json({ status: 'ok', response: text, keyPrefix: key.slice(0, 18) + '…' })
  } catch (err) {
    return NextResponse.json({
      status: 'error',
      message: err instanceof Error ? err.message : String(err),
      keyPrefix: key.slice(0, 18) + '…',
    })
  }
}
