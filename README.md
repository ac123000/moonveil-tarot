# Moonveil Tarot

Write down what's on your mind, pick an angle, draw three cards from a full 78-card deck, and get a reading. Visitors choose 中文 or English on the first page.

## Run it locally

```bash
npm install
npm run dev
```

It works without any setup, using simple built-in text. With a key, the directions and the reading are written by AI for each question. For AI readings, copy `.env.example` to `.env.local` and add a Gemini API key.

## Put it on Vercel

1. In Vercel, choose **Add New > Project** and import this repo. Keep the default settings.
2. Under **Environment Variables**, add `GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/apikey)).
3. Click **Deploy**. Every later push to `main` goes live automatically.

If you add the key after the first deploy, redeploy for it to take effect.

## How it fits together

- `src/`: the page visitors see (React + Vite)
- `api/`: two Vercel functions that keep the AI key off the page
- `lib/reading.js`: prompts, input checks and built-in readings
- `lib/intents.js`: built-in directions matched to the question
- `lib/cards.js`: the 78 cards and their meanings
- `lib/cards-zh.js`: Chinese card names and meanings
- `src/text.jsx`: all on-page wording in both languages
- `npm test`: checks the reading logic

Questions are sent to Google Gemini when a key is set. The app itself stores nothing.

## Credits

- English card names and meanings adapted from [Taro's Tarot](https://tarostarot.com/tarot-card-data), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Card art: Pamela Colman Smith, 1909 Rider-Waite-Smith deck, public domain in the US
- Fonts: Tangerine, Crimson Text and Playfair Display (SIL Open Font License)
