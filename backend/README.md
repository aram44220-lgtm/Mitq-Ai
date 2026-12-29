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

## Local Windows run

From the `backend` folder:

```powershell
Copy-Item .env.example .env
# Fill backend/.env
.\build-windows.ps1
$env:Path = "C:\msys2\ucrt64\bin;$env:Path"
.\mitq_backend.exe
```

The direct Windows script avoids a known `MinGW Makefiles` issue with non-ASCII project paths such as this repository's Armenian folder name. If the repository is moved to an ASCII-only path, the CMake commands also work; add `-DOPENSSL_ROOT_DIR=C:/msys2/ucrt64` if CMake cannot find OpenSSL. The HTTP and JSON headers are already vendored in `third_party`, so the build does not download dependencies. The service starts on `http://localhost:8080`.

## Render deployment

Deploy the `backend` directory as a Docker service. Set the variables from `.env.example` in Render Environment. Set `CORS_ALLOWED_ORIGIN` to the deployed frontend URL and set `VITE_API_BASE_URL` in the frontend build environment to the backend URL.

Do not upload `.env`, service-account JSON, or private AI keys to the repository.

