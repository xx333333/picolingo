# PicoLingo

**Turn your camera roll into a language lesson.** Take or upload a photo, tap something in it, and get a Polaroid-style flashcard for that word in the language you're learning.

Built for the Claude Builders Club Hackathon, April 2026.

## How it works

1. **Pick a photo.** It is resized in the browser before it is sent.
2. **Detect.** Claude finds the most distinct objects in the photo and returns their names and bounding boxes. If there is more than one, you tap the one you want.
3. **Learn.** A second Claude call writes the card: the word, pronunciation, part of speech, gender, translation, a mnemonic and an example sentence.
4. **Study.** Saved cards go into a wordbook with a shuffled "got it / missed it" study mode and a score at the end.

## Tech

- **App:** Next.js 14, React 18, TypeScript, Tailwind CSS and Less
- **AI:** Anthropic API (vision input, JSON output), called only from server routes so the API key never reaches the browser
- **Storage:** the browser's local storage, so there are no accounts and no database

| Where | What |
|---|---|
| `lib/claude.ts` | Prompts and calls for detection and card writing |
| `app/api/detect`, `app/api/identify` | Server routes |
| `lib/storage.ts` | Saved cards |
| `app/wordbook/study` | Study mode |

## Run it

You need Node.js and an [Anthropic API key](https://console.anthropic.com/).

```sh
npm install
cp .env.local.example .env.local   # then add your key
npm run dev
```

Open http://localhost:3000.
