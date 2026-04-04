export interface IdentifyResult {
  word: string
  pronunciation: string
  partOfSpeech: string
  gender: string | null
  englishTranslation: string
  mnemonic: string
  exampleSentence: string
  exampleTranslation: string
}

export interface DetectedObject {
  label: string   // English name of the object
  x: number       // left edge as % of image width  (0–100)
  y: number       // top edge as % of image height (0–100)
  width: number   // box width as % of image width  (0–100)
  height: number  // box height as % of image height (0–100)
}

async function anthropicPost(body: object): Promise<Response> {
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  })
}

/** Detect all prominent objects in the image and return their bounding boxes. */
export async function detectObjects(
  imageBase64: string,
  mimeType: string,
): Promise<DetectedObject[]> {
  const res = await anthropicPost({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mimeType, data: imageBase64 } },
          {
            type: 'text',
            text: `Identify the 2–6 most distinct, nameable objects in this image.
For each object return its English label and bounding box as percentages of the image dimensions.
Respond ONLY with a valid JSON array — no markdown, no extra text:
[{"label":"chair","x":10,"y":20,"width":35,"height":50}, ...]
Coordinates must be 0–100. Make boxes tight around each object.`,
          },
        ],
      },
    ],
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Anthropic API error ${res.status}`)
  }

  const data = await res.json()
  const block = data.content?.find((b: { type: string }) => b.type === 'text')
  if (!block) throw new Error('No response from API')

  const cleaned = block.text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  const objects = JSON.parse(cleaned) as DetectedObject[]

  // Clamp all values to valid range
  return objects.map((o) => ({
    label: o.label,
    x: Math.max(0, Math.min(100, o.x)),
    y: Math.max(0, Math.min(100, o.y)),
    width: Math.max(4, Math.min(100, o.width)),
    height: Math.max(4, Math.min(100, o.height)),
  }))
}

/** Generate a language-learning card for a specific object in the image. */
export async function identifyObject(
  imageBase64: string,
  mimeType: string,
  targetLanguage: string,
  objectLabel?: string,
): Promise<IdentifyResult> {
  const focus = objectLabel
    ? `Focus on the "${objectLabel}" in the image.`
    : 'Focus on the single most prominent object.'

  const res = await anthropicPost({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: `You are a language learning assistant. The user is learning ${targetLanguage}.
${focus}
Respond ONLY with a valid JSON object — no markdown, no backticks, no explanation:
{
  "word": string,
  "pronunciation": string,
  "partOfSpeech": string,
  "gender": string | null,
  "englishTranslation": string,
  "mnemonic": string,
  "exampleSentence": string,
  "exampleTranslation": string
}`,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mimeType, data: imageBase64 } },
          { type: 'text', text: 'Generate the language learning card JSON.' },
        ],
      },
    ],
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Anthropic API error ${res.status}`)
  }

  const data = await res.json()
  const block = data.content?.find((b: { type: string }) => b.type === 'text')
  if (!block) throw new Error('No text response from API')

  const cleaned = block.text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  return JSON.parse(cleaned) as IdentifyResult
}
