# Mitq AI C++ backend

The backend is a small C++20 HTTP service. It keeps Firebase and AI credentials on the server and exposes only the API the frontend needs.

## Endpoints

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <Firebase ID token>`
- `POST /api/ai/chat` with the same bearer token

The AI gateway supports Gemini's native `generateContent` API and OpenAI-compatible chat-completions endpoints. It tries provider 1, then provider 2, then provider 3 when a configured provider is unavailable. Common dashboard URLs are normalized at runtime, but production values should still be the actual API base URLs from `.env.example`.

Firebase account creation and login are handled by Firebase Identity Toolkit REST endpoints. The backend never stores plaintext passwords. The current vertical slice covers authentication, token validation, and AI requests; Firestore profile/progress synchronization can be added as the next API module.

## Render deployment

Deploy the `backend` directory as a Docker service through [`render.yaml`](../render.yaml). Set the variables from `.env.example` in Render Environment. Set `CORS_ALLOWED_ORIGIN` to the deployed frontend URL and set `VITE_API_BASE_URL` in the Vercel project environment to the public backend URL.

The Docker image builds the C++20 service with CMake, OpenSSL, and the vendored HTTP/JSON headers. No dependency download is required during the application build.

Do not upload `.env`, service-account JSON, or private AI keys to the repository.

