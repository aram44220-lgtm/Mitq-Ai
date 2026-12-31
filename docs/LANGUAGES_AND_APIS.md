# Mitq Languages — architecture, algorithms and API catalog

The Languages section is a complete, responsive language-learning studio:

- **53-language catalog** with locally hosted flag SVGs and original vector travel-poster artwork for six world regions (Europe, East Asia, Middle East, South Asia, Central Asia, Africa).
- **Full A1 courses** (6 units, 48 words, grammar cards and example sentences) for English, Armenian, Russian, French, German, Spanish, Italian and Portuguese, plus an honest 12-word **Starter** course for the other 45 languages.
- **Gamified lessons** with five exercise types (meaning, reverse translation, listening, spelling, sentence building), 5 hearts, combos, XP, levels, daily XP goal, day streaks, sound effects and the Mitq mascot as a friendly coach.
- **FSRS-5 spaced repetition** (`ts-fsrs`, the open-source implementation of the Free Spaced Repetition Scheduler from `github.com/open-spaced-repetition/ts-fsrs`) with adaptive review queues and a 7-day forecast.
- **Live dictionary & translator**, **grammar cards**, **browser pronunciation (Web Speech API)**, and an **AI tutor** ("Mitq AI Coach").
- **Firebase Firestore progress sync** with local-storage cache and last-write-wins conflict resolution.
- **Interface in Armenian, Russian and English**, light/dark themes inherited from the app settings.

## Files

| Area | Files |
| --- | --- |
| Catalog & courses | `src/data/languages/catalog.ts`, `src/data/languages/course.ts` |
| Progress & FSRS | `src/services/languageProgress.ts` |
| Lesson engine | `src/utils/languageEngine.ts` (+ `languageEngine.test.ts`) |
| API clients | `src/services/languageApi.ts` |
| UI | `src/components/languages/LanguageCatalog.tsx`, `LanguageCourse.tsx`, `CoursePanels.tsx`, `LessonPlayer.tsx`, `LanguageArtwork.tsx` |
| Flags | `public/flags/*.svg` |
| Backend | `backend/src/main.cpp` |
| Security rules | `firestore.rules` |

## Algorithms

- **FSRS-5 scheduler** — every answer updates a real FSRS card (`stability`, `difficulty`, `due`, `reps`, `lapses`, `state`) with desired retention 0.90, maximum interval 365 days and fuzzing enabled. Grades map from performance: wrong → `Again`, correct → `Good`, fast + combo → `Easy`.
- **Adaptive review** — due cards are ordered by due time then stability; mature cards (2+ reviews and stability ≥ 4 days) are asked in harder formats (reverse translation, listening, writing), young cards in recognition formats.
- **Answer checking** — Unicode NFKC normalisation, lowercasing, punctuation stripping, diacritic tolerance and **Levenshtein distance** for "almost correct — check the spelling" feedback (1 edit for short words, 2 for words of 7+ letters).
- **XP & levels** — base 10 XP, combo bonus (up to +10), speed bonus (+3 under 4.5 s), review ×1.25; level curve requires `100 + 50·(N−1)` XP per level with titles Explorer → Communicator → Traveller → Ambassador.
- **Fuzzy catalog search** — `fuse.js` over localized name, native name and language code.
- **Progress migration & sync** — v1 progress documents are normalised to v2; local cache and Firestore copies merge by `updatedAt` (last write wins); saves are queued serially to preserve ordering.

## Backend endpoints added for Languages

All JSON, CORS-enabled, bearer token required where noted.

| Method & path | Auth | Purpose |
| --- | --- | --- |
| `GET /api/languages/progress` | Firebase bearer | Lists all language progress documents for the signed-in user |
| `GET /api/languages/progress/:lang` | Firebase bearer | Loads one course's progress |
| `POST /api/languages/progress/:lang` | Firebase bearer | Saves one course's progress (max 800 KB) |
| `GET /api/languages/translate?q=&from=&to=` | None | DeepL proxy when `DEEPL_API_KEY` is set, with keyless MyMemory fallback (`source: deepl \| mymemory`) |
| `GET /api/languages/dictionary/en/:word` | None | Normalised Free Dictionary API proxy |
| `POST /api/languages/tutor` | Firebase bearer | AI language tutor using the existing provider cascade |

The existing `POST /api/ai/chat` behaviour is preserved; AI helpers now accept a custom system prompt and reuse the same 3-provider cascade for the tutor.

## API catalog — what you need and where to add it

### 1. Firebase Authentication (Identity Toolkit REST) — **already existed before Languages**

- **Used for:** email registration/login and verifying bearer tokens for progress and AI endpoints.
- **Where to get it:** [Firebase Console](https://console.firebase.google.com/) → project → Project settings → General → Web API Key; enable **Email/Password** in Authentication → Sign-in method.
- **Free:** Spark plan, generous free tier.
- **Where it goes:** backend env `FIREBASE_WEB_API_KEY`, `FIREBASE_PROJECT_ID` (plus the other `FIREBASE_*` values in `.env.example`).
- **Status:** pre-existing. No new key required.

### 2. Firebase Firestore REST (language progress) — **added with Languages**

- **Used for:** cloud storage of per-user, per-course progress (`languageProgress/{uid}/courses/{lang}`).
- **Where to get it:** same Firebase project → Build → Firestore Database → Create database (production mode). Project ID is in Project settings.
- **Free:** Spark plan free quota (1 GiB storage, 50k reads/20k writes per day) is far more than enough.
- **Where it goes:** `FIREBASE_PROJECT_ID` (backend) — already-listed env var, no extra secret.
- **Required setup:** publish `firestore.rules` (Firebase Console → Firestore Database → Rules → Publish, or `firebase deploy --only firestore:rules` after `firebase init firestore`). Without the rules, Firestore denies all reads/writes and the UI silently stays in local-cache mode.
- **Status:** newly used for Languages (rules file added).

### 3. MyMemory Translation API — **added with Languages**

- **Used for:** keyless fallback for live word/phrase translation in the Dictionary tab (DeepL is tried first when `DEEPL_API_KEY` is configured).
- **Endpoint:** `https://api.mymemory.translated.net/get?q=...&langpair=en|ru`
- **Key required:** **No.** Optionally set `MYMEMORY_EMAIL` to increase the free anonymous quota (5 000 chars/day anonymous → 50 000/day with e-mail).
- **Free:** yes, no paid tier needed.
- **Where to get it:** [mymemory.translated.net](https://mymemory.translated.net/doc/spec.php) — just an e-mail address for the optional quota increase.
- **Where it goes:** backend env `MYMEMORY_EMAIL` (optional; Render env or `backend/.env`). Frontend falls back to the public CORS endpoint if the backend is unreachable.
- **Status:** new.

### 4. Free Dictionary API (dictionaryapi.dev) — **added with Languages**

- **Used for:** English definitions, phonetics and audio for words typed in the Dictionary tab when English is involved.
- **Endpoint:** `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- **Key required:** **No.** No account, no env variable.
- **Free:** yes.
- **Where to get it:** [dictionaryapi.dev](https://dictionaryapi.dev/) (open source, data from Wiktionary).
- **Where it goes:** nothing to configure.
- **Status:** new.

### 5. AI Language Tutor — **reuses existing AI provider cascade**

- **Used for:** Mitq AI Coach in the Review tab (explain, roleplay, quiz, feedback modes).
- **Key required:** the existing AI provider variables. Configure at least one of the three providers in the backend:
  - `AI_PROVIDER_1_*` — [Google AI Studio](https://aistudio.google.com/apikey) Gemini API key (use `gemini-3.5-flash-lite`; legacy `gemini-2.5-flash` is auto-mapped to it).
  - `AI_PROVIDER_2_*` — e.g. [Groq Console](https://console.groq.com/keys) OpenAI-compatible base URL `https://api.groq.com/openai/v1` (free tier).
  - `AI_PROVIDER_3_*` — [OpenRouter](https://openrouter.ai/keys) base URL `https://openrouter.ai/api/v1` with a free `:free` model (free tier).
- **Where to get them:** links above; create a key and paste it in Render env / `backend/.env` only — keys stay server-side.
- **Free:** free tiers exist for all three providers; usage limits depend on each provider.
- **Status:** provider cascade and keys pre-existed; the `/api/languages/tutor` endpoint and tutor prompt/response parsing are new.

### 6. Web Speech API (SpeechSynthesis) — **added with Languages**

- **Used for:** pronunciation of words, examples and translations.
- **Key required:** **No**; built into modern browsers.
- **Where it goes:** nothing. Voice availability depends on the OS/browser language packs; if a locale voice is missing the browser uses its default voice.
- **Status:** new.

### 7. flagcdn.com flag SVGs — **added with Languages**

- **Used for:** flag icons in the catalog, headers and dictionary.
- **Status:** static SVG files downloaded from [flagcdn.com](https://flagcdn.com/) into `public/flags/`; no runtime API/key. Flags are provided by flagcdn under their free licence (flagpedia.net); attribution is appreciated.

### 8. OCR.space — **added with AI photo homework help**

- **Used for:** fallback OCR when the AI vision cascade cannot process an attached photo (`POST /api/ai/chat` with `attachmentDataUrl`).
- **Key required:** free key from [ocr.space/ocrapi/freekey](https://ocr.space/ocrapi/freekey); 25,000 requests/month free, 1 MB files, 500/day per IP.
- **Where it goes:** backend env `OCR_SPACE_API_KEY`, `OCR_SPACE_ENGINE=3` (optional; `3` for handwriting/200+ languages, `2` for speed).
- **Status:** new. Full details: [`AI_VISION_AND_OCR.md`](./AI_VISION_AND_OCR.md).

## Environment variables summary

### Backend (`backend/.env` locally or Render → Environment)

```dotenv
FIREBASE_WEB_API_KEY=...        # existing: Firebase Identity Toolkit
FIREBASE_PROJECT_ID=...         # existing: also used by Firestore progress
CORS_ALLOWED_ORIGIN=...         # existing: deployed frontend origin
AI_PROVIDER_1_KIND=gemini       # existing: tutor + AI chat
AI_PROVIDER_1_BASE_URL=https://generativelanguage.googleapis.com/v1beta
AI_PROVIDER_1_API_KEY=...
AI_PROVIDER_1_MODEL=gemini-3.5-flash-lite
AI_PROVIDER_2_KIND=openai_compatible
AI_PROVIDER_2_BASE_URL=https://api.groq.com/openai/v1
AI_PROVIDER_2_API_KEY=...
AI_PROVIDER_2_MODEL=...
AI_PROVIDER_3_KIND=openai_compatible
AI_PROVIDER_3_BASE_URL=https://openrouter.ai/api/v1
AI_PROVIDER_3_API_KEY=...
AI_PROVIDER_3_MODEL=...
MYMEMORY_EMAIL=...              # optional, keyless fallback quota
DEEPL_API_KEY=...               # NEW, primary translator (free keys end with :fx)
WOLFRAM_APP_ID=...              # NEW, STEM solver tab
```

### Frontend

No new frontend environment variables are required. Existing `VITE_API_BASE_URL` points to the deployed C++ gateway. If the gateway is unavailable, translation and dictionary still work directly from the browser; Firestore sync and the AI tutor require the gateway.

## Deployment checklist

1. Set the backend environment variables above in Render and redeploy the C++ service.
2. Enable Firestore (production mode) and publish `firestore.rules`.
3. Enable Email/Password sign-in in Firebase Authentication.
4. Add `DEEPL_API_KEY` for DeepL primary translation and `WOLFRAM_APP_ID` for the STEM solver; `MYMEMORY_EMAIL` remains optional. Paiza.io code execution needs no key.
5. Keep `.env` / `backend/.env` out of git — only `.env.example` templates are committed. See [`WOLFRAM_AND_CODE_RUNNER.md`](./WOLFRAM_AND_CODE_RUNNER.md).
