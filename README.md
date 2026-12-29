# Mitq AI

Mitq AI is a Vite/React learning frontend with a separate C++20 API gateway. The browser never receives AI provider secrets: authentication and AI requests go through `backend/`.

## Local development

Prerequisites: Node.js, and MSYS2 UCRT64 with `g++` and OpenSSL if you want to run the C++ API locally.

Install frontend dependencies:

```powershell
npm install
```

The local frontend configuration is in `.env` and points to `http://localhost:8080`. It is ignored by Git. Keep private provider keys only in `backend/.env`.

Start the backend in terminal 1:

```powershell
cd backend
Copy-Item .env.example .env # only on a fresh checkout
# Fill backend/.env with Firebase and AI provider values
.\build-windows.ps1
$env:Path = "C:\msys2\ucrt64\bin;$env:Path"
.\mitq_backend.exe
```

Start the frontend in terminal 2:

```powershell
npm run dev
```

Open `http://localhost:3000`. Check the backend independently at `http://localhost:8080/health`.

## Backend API

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <Firebase ID token>`
- `POST /api/ai/chat` with the same bearer token

The backend uses Firebase Identity Toolkit REST for email authentication and supports Gemini native `generateContent` plus OpenAI-compatible providers such as Groq and OpenRouter. See [`backend/README.md`](./backend/README.md) for the complete environment and Render setup.

## Render deployment

[`render.yaml`](./render.yaml) defines the C++ backend Docker service. Connect the GitHub repository to Render, create the Blueprint, and fill the `sync: false` variables in Render's Environment settings. Set `CORS_ALLOWED_ORIGIN` to the deployed frontend origin.

For a deployed frontend, set its build-time variable `VITE_API_BASE_URL` to the public backend URL, run `npm run build`, and publish `dist/` as a static site. After the repository is connected, a Git push can trigger Render's automatic rebuild and deploy.

Never commit `.env`, Firebase service-account files, or AI API keys. If a private key was ever pasted into a tracked file or shared publicly, revoke and replace it before deploying.

## Frontend learning flows

See [`FRONTEND_QUIZ_AND_PROGRAMMING.md`](./FRONTEND_QUIZ_AND_PROGRAMMING.md) for the quiz behavior and programming reference structure.
