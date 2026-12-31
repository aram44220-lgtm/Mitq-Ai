# Mitq AI C++ backend

The backend is a small C++20 HTTP service. It keeps Firebase and AI credentials on the server and exposes only the API the frontend needs.

## Endpoints

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <Firebase ID token>`
- `POST /api/ai/chat` with the same bearer token — text chat; accepts `attachmentDataUrl` (`data:image/jpeg|png|webp|gif;base64,...`, max ~6 MB base64) for photo analysis via the AI vision cascade with OCR.space fallback
- `GET /api/languages/progress` — list all of the user's language progress documents (bearer token)
- `GET /api/languages/progress/:lang` — load one course's progress (bearer token)
- `POST /api/languages/progress/:lang` — save one course's progress (bearer token, max 800 KB)
- `GET /api/languages/translate?q=&from=&to=` — DeepL translation proxy when `DEEPL_API_KEY` is set (free keys ending in `:fx` use `api-free.deepl.com`); keyless MyMemory is the automatic fallback (`source` is `deepl` or `mymemory`)
- `GET /api/languages/dictionary/en/:word` — Free Dictionary API proxy (free, keyless)
- `POST /api/languages/tutor` — AI language tutor using the provider cascade below (bearer token)
- `POST /api/tools/wolfram` — Wolfram|Alpha short-answer proxy (bearer token, JSON `{ "query": "..." }`, max 500 chars; needs `WOLFRAM_APP_ID`)
- `POST /api/code/run` — Paiza.io code execution proxy (bearer token, JSON `{ "language": "<studio-id>", "sourceCode": "...", "stdin": "..." }`; needs no API key)

The AI gateway supports Gemini's native `generateContent` API and OpenAI-compatible chat-completions endpoints. It tries provider 1, then provider 2, then provider 3 when a configured provider is unavailable. Common dashboard URLs are normalized at runtime, but production values should still be the actual API base URLs from `.env.example`. The same cascade powers `/api/ai/chat` and `/api/languages/tutor` (the tutor adds a custom system prompt and parses optional follow-up suggestions).

For photo attachments, `/api/ai/chat` sends the image inline to the provider cascade (Gemini `inline_data`, or OpenAI-compatible `image_url` for vision models). If every provider fails, the backend extracts text with OCR.space (`OCR_SPACE_API_KEY`) and retries the text cascade, marking the reply with `ocrUsed: true`. The frontend compresses photos to a compact JPEG before uploading.

Firebase account creation and login are handled by Firebase Identity Toolkit REST endpoints. The backend never stores plaintext passwords. Language progress is stored in Cloud Firestore under `languageProgress/{uid}/courses/{lang}` using the signed-in user's Firebase ID token; publish [`firestore.rules`](../firestore.rules) in Firebase Console → Firestore → Rules so each user can only access their own documents. Without published rules, progress stays in the local browser cache and cloud sync reports unavailable.

## Environment variables

See [`.env.example`](./.env.example). New optional/required integration variables: `DEEPL_API_KEY` (DeepL API Free primary translator; MyMemory remains the keyless fallback), `WOLFRAM_APP_ID` (Wolfram|Alpha STEM solver), `OCR_SPACE_API_KEY` (free OCR fallback, https://ocr.space/ocrapi/freekey), `OCR_SPACE_ENGINE` (defaults to `3`), and `MYMEMORY_EMAIL` (optional higher fallback quota). Paiza.io code execution needs **no key or env variable**. `FIREBASE_WEB_API_KEY`, `FIREBASE_PROJECT_ID` and the `AI_PROVIDER_1..3_*` variables power Firebase auth, Firestore progress, the AI tutor, AI chat and AI Vision. The Gemini provider defaults to `gemini-3.5-flash-lite`; legacy `gemini-2.5-flash` values are automatically mapped to it. Complete guides to obtaining every free key and where to put it are in [`../docs/LANGUAGES_AND_APIS.md`](../docs/LANGUAGES_AND_APIS.md), [`../docs/AI_VISION_AND_OCR.md`](../docs/AI_VISION_AND_OCR.md) and [`../docs/WOLFRAM_AND_CODE_RUNNER.md`](../docs/WOLFRAM_AND_CODE_RUNNER.md).

## Render deployment

Deploy the `backend` directory as a Docker service through [`render.yaml`](../render.yaml). Set the variables from `.env.example` in Render Environment. Set `CORS_ALLOWED_ORIGIN` to the deployed frontend URL and set `VITE_API_BASE_URL` in the Vercel project environment to the public backend URL.

The Docker image builds the C++20 service with CMake, OpenSSL, and the vendored HTTP/JSON headers. No dependency download is required during the application build.

Do not upload `.env`, service-account JSON, or private AI keys to the repository.

