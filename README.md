# Mitq AI

Mitq AI is an AI-powered educational platform created to help children and teenagers learn in a clear, engaging, and supportive digital environment. The project combines structured school subjects, interactive quizzes, programming references, multilingual learning tools, and an AI study assistant in one product.

## Why Mitq AI was created

Many students need a learning experience that is more accessible, visual, and interactive than a traditional textbook. Mitq AI is designed to make studying feel less intimidating while still providing meaningful explanations, practice, feedback, and a clear path for progress.

The platform is intended for young learners, families, and educators who want a modern educational tool that supports independent study. It focuses on practical understanding instead of memorizing isolated answers.

## Main capabilities

- Learning tools: **Mitq Languages** — gamified language-learning studio with a 53-language catalog, original regional artwork and flags, 8 full A1 courses plus starter courses for 45 more languages, FSRS-5 spaced repetition (`ts-fsrs`), adaptive review, live translator and dictionary, AI language tutor, XP/levels/streaks/hearts, and Firestore-synced progress.
- Interactive quizzes with four answer choices, instant feedback, progress tracking, and final results.
- School subjects such as mathematics, chemistry, biology, history, physics, and languages.
- A programming learning library covering approximately 30 programming languages, including Python, JavaScript, TypeScript, C, C++, Java, Go, Rust, PHP, Kotlin, Swift, SQL, and others.
- Structured programming references with concepts, examples, syntax, exercises, and practical foundations.
- **Live code runner** in Programming Studio: supported languages compile and execute in a real sandboxed runner (Paiza.io, keyless) with stdout/stderr and exit-code feedback, while historical languages use the safe local syntax checker.
- **STEM solver tab**: Wolfram|Alpha answers math, physics, and chemistry queries directly inside STEM subject pages.
- Multilingual content and interface support for Armenian, Russian, and English learning experiences.
- AI study assistance for explanations, questions, revision, and learning guidance — including **photo homework help**: the assistant reads text, equations, handwriting and diagrams from an attached photo via the AI vision cascade, with a free OCR.space fallback when no vision model is active.
- Firebase-based email authentication and protected API access.
- Progressive Web App support for a fast, installable learning experience.

## Technology stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Vite PWA and Workbox

### Backend

- C++20
- cpp-httplib for the HTTP server
- nlohmann/json for JSON processing
- OpenSSL for secure network communication
- CMake and Docker for deployment

### Platform services

- Platform services:
  - Firebase Identity Toolkit for account registration, login, and token validation.
  - Firebase Firestore for language progress sync (`firestore.rules`).
  - Gemini native API (`gemini-3.5-flash-lite`) for AI responses and AI Vision.
  - OpenAI-compatible AI providers such as Groq and OpenRouter as additional providers (also power the AI language tutor).
  - OCR.space free OCR API (fallback for photos when the vision model is unavailable; key required, free tier).
  - DeepL API Free for primary translation, with keyless MyMemory Translation API as fallback.
  - Wolfram|Alpha API for the STEM solver tab.
  - Paiza.io free public code runner (`api_key=guest`) for real code execution in Programming Studio.
  - Free Dictionary API / dictionaryapi.dev (free, keyless) for English definitions.
  - Browser Web Speech API for pronunciation.
  - flagcdn.com SVG flags stored locally in `public/flags/`.
  - Vercel for the frontend deployment.
  - Render for the C++ backend deployment.
  - GitHub as the source repository and deployment trigger.

## Architecture

The browser communicates with the C++ API gateway instead of calling private AI providers directly. Firebase authentication is handled through the backend, and AI credentials stay on the server. The frontend is a Vite application deployed separately from the backend, while Render runs the Dockerized C++ API service.

## Backend API

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with a Firebase bearer token
- `POST /api/ai/chat` with a Firebase bearer token — text chat and photo analysis (`attachmentDataUrl` with a `data:image/...;base64,...` payload)
- `GET /api/languages/progress` and `GET|POST /api/languages/progress/:lang` with a Firebase bearer token
- `GET /api/languages/translate?q=&from=&to=` (DeepL primary with MyMemory fallback)
- `GET /api/languages/dictionary/en/:word` (Free Dictionary proxy)
- `POST /api/languages/tutor` with a Firebase bearer token (AI language tutor)
- `POST /api/tools/wolfram` with a Firebase bearer token (Wolfram|Alpha STEM short answer)
- `POST /api/code/run` with a Firebase bearer token (Paiza.io real code execution)

The deployment configuration is available in [`render.yaml`](./render.yaml). Environment variables are documented in [`backend/.env.example`](./backend/.env.example). Private `.env` files and API keys must never be committed to GitHub. The full Languages architecture, algorithms and API setup catalog (where to obtain each free key and where to put it) is in [`docs/LANGUAGES_AND_APIS.md`](./docs/LANGUAGES_AND_APIS.md), and Firestore rules are in [`firestore.rules`](./firestore.rules).

## Project documentation

- [`docs/LANGUAGES_AND_APIS.md`](./docs/LANGUAGES_AND_APIS.md) — Languages module, FSRS-5 engine, and free API catalog / setup guide.
- [`docs/AI_VISION_AND_OCR.md`](./docs/AI_VISION_AND_OCR.md) — photo homework help: AI vision cascade, OCR.space fallback, setup and API details.
- [`docs/WOLFRAM_AND_CODE_RUNNER.md`](./docs/WOLFRAM_AND_CODE_RUNNER.md) — DeepL, Wolfram|Alpha and Paiza.io endpoints, setup, supported languages, and fallback behavior.
- [`backend/README.md`](./backend/README.md) — backend architecture, API, and deployment configuration.
- [`FRONTEND_QUIZ_AND_PROGRAMMING.md`](./FRONTEND_QUIZ_AND_PROGRAMMING.md) — quiz behavior and programming reference structure.

## License

Mitq AI is distributed under the MIT License. See [`LICENSE`](./LICENSE).
