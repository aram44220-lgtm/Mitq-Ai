# DeepL, Wolfram|Alpha and Paiza.io integrations

This document covers the API integrations added on top of the Languages studio and AI Vision work.

## Overview

| Feature | Provider | Backend endpoint | Server env |
| --- | --- | --- | --- |
| Live translation | **DeepL API Free** (primary), **MyMemory** (keyless fallback) | `GET /api/languages/translate?q=&from=&to=` | `DEEPL_API_KEY` (optional; MyMemory works without it) |
| STEM solver tab | **Wolfram|Alpha** Short Answers API | `POST /api/tools/wolfram` (bearer token) | `WOLFRAM_APP_ID` |
| Live code runner | **Paiza.io** public runner (`api_key=guest`) | `POST /api/code/run` (bearer token) | none |
| AI chat, AI Vision, tutor | **Gemini** native API (default model `gemini-3.5-flash-lite`) + OpenAI-compatible fallbacks | `POST /api/ai/chat`, `POST /api/languages/tutor` | `AI_PROVIDER_1..3_*` |

All keys stay on the C++ backend. Never put `DEEPL_API_KEY`, `WOLFRAM_APP_ID` or AI keys into frontend code, `VITE_*` variables, or tracked `.env` files.

## 1. DeepL translation

- **Endpoint used by the backend:** `POST https://api-free.deepl.com/v2/translate`
  for keys ending with `:fx` (free plan), otherwise `https://api.deepl.com/v2/translate`.
- **Auth header:** `Authorization: DeepL-Auth-Key <DEEPL_API_KEY>`.
- **Where to get a free key:** <https://www.deepl.com/en/products/api> — the API Free plan includes 500,000 characters per month and keys end with `:fx`.
- **Where to put it:** Render → backend service → Environment → `DEEPL_API_KEY`, or local `backend/.env` (git-ignored).
- **Behavior:** `/api/languages/translate` tries DeepL first. If the key is missing, the language pair is unsupported, or DeepL returns an error/limit response, the request automatically falls back to keyless MyMemory (with optional `MYMEMORY_EMAIL` quota boost). Response shape:
  ```json
  { "translation": "доброе утро", "match": 1, "source": "deepl" }
  ```
  `source` is `deepl` or `mymemory`. The frontend dictionary shows the actual provider used.
- **Language codes:** app codes are upper-cased for DeepL; `en → EN-US`/`EN`, `pt → PT-PT`/`PT`, `zh → ZH-HANS`/`ZH`, `nb/no → NB` are mapped for DeepL compatibility.

## 2. Wolfram|Alpha STEM solver

- **Endpoint used by the backend:** `GET https://api.wolframalpha.com/v1/result?i=<query>&appid=<WOLFRAM_APP_ID>&units=metric`.
- **Where to get an AppID:** <https://developer.wolframalpha.com/access> (free Developer plan, non-commercial use).
- **Where to put it:** Render → backend service → Environment → `WOLFRAM_APP_ID`, or local `backend/.env`. Only the AppID is needed — do not store it in the frontend.
- **Backend endpoint:** `POST /api/tools/wolfram`
  - Requires `Authorization: Bearer <Firebase ID token>`.
  - Request: `{ "query": "solve x^2 - 5x + 6 = 0" }` (max 500 characters).
  - Success `200`: `{ "answer": "the 1st is x equals 2 and the 2nd is x equals 3", "query": "...", "provider": "wolfram_alpha" }`.
  - Errors: `422 wolfram_no_result` (Wolfram did not understand), `429 rate_limited`, `502 wolfram_auth_failed` (bad AppID), `503 wolfram_not_configured` (env missing), `503 wolfram_unavailable` (network timeout).
- **Frontend UI:** every STEM subject page (Mathematics, Physics, Chemistry, Biology, Informatics) gets a **STEM solver** tab with example queries, loading/error states, and a copyable answer card.

## 3. Real code execution with Paiza.io

Judge0 CE (`ce.judge0.com`) is currently unreliable/requires payment details, and the hosted Piston/Wandbox endpoints are restricted or broken. Mitq therefore uses the free public **Paiza.io** runner API, which requires no key (`api_key=guest`) and no environment variable.

- **Backend endpoint:** `POST /api/code/run`
  - Requires `Authorization: Bearer <Firebase ID token>`.
  - Request: `{ "language": "python", "sourceCode": "print(21 * 2)", "stdin": "" }` (stdio optional, max 4 KB; source max 24 KB).
  - Response `200` for a supported language:
    ```json
    {
      "supported": true,
      "provider": "paiza",
      "language": "python",
      "stdout": "42\n",
      "stderr": "",
      "buildStdout": "",
      "buildStderr": "",
      "exitCode": "0",
      "buildExitCode": "0",
      "buildResult": "",
      "result": "success",
      "time": "0.01",
      "memory": "8148000"
    }
    ```
  - Unsupported languages return `200 { "supported": false, "provider": "paiza" }`, and the frontend falls back to the safe static checker.
  - Other errors: `400 invalid_code`, `413 code_too_large` / `input_too_large`, `429 rate_limited`, `502 runner_failed` / `runner_invalid_response`, `503 runner_unavailable`, `504 runner_timeout`.
- **Supported Programming Studio languages (17):**
  `c`, `cpp`, `csharp`, `java`, `python`, `perl`, `haskell`, `javascript`, `typescript`, `php`, `ruby`, `scala`, `go`, `rust`, `kotlin`, `swift`, `cobol`.
- **Starter-code wrappers:** the backend adapts snippet-style challenges automatically:
  - C# snippets without a class are wrapped in `using System; class Program { static void Main() { ... } }`.
  - Scala snippets without an `object`/`class` are wrapped in `object Main extends App { ... }`.
  - COBOL snippets without the identification header are wrapped with `PROGRAM-ID. Main.` and fixed-format indentation.
- **Unsupported historical languages (13):** `plankalkul`, `assembly`, `fortran`, `lisp`, `algol`, `basic`, `pascal`, `prolog`, `smalltalk`, `sql`, `erlang`, `lua`, `zig` use the existing safe local `evaluateCodeChallenge` checker (verifies required syntax tokens without executing untrusted code).
- **Pass criterion for live runs:** compilation succeeded (`buildResult` is empty or `success`), execution succeeded (`result === "success"`), exit code is `0`, and normalized stdout matches the challenge's `expectedOutput` (CRLF and trailing whitespace normalized). Compiler/runtime errors show the compiler output, stderr, exit code and timing in the Practice console.
- **Fallback behavior:** if the gateway is missing, the user is not signed in, the runner is unavailable/times out, or the language is unsupported, the UI transparently uses the static checker and displays a note. Compile/runtime failures from an actual run are reported as failures (they never fall back to the token checker).
- **Timeout:** the backend polls Paiza.io for up to ~20 seconds per run.

## Environment checklist (Render → backend → Environment)

```dotenv
# Add / update:
DEEPL_API_KEY=...                     # DeepL API Free key ending with :fx
WOLFRAM_APP_ID=...                    # Wolfram|Alpha AppID
AI_PROVIDER_1_MODEL=gemini-3.5-flash-lite   # replaces retired gemini-2.5-flash
```

No new frontend variables are needed. Paiza.io requires no key. `render.yaml` and `backend/.env.example` list the new variables.
