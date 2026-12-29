# Mitq AI

Mitq AI is an AI-powered educational platform created to help children and teenagers learn in a clear, engaging, and supportive digital environment. The project combines structured school subjects, interactive quizzes, programming references, multilingual learning tools, and an AI study assistant in one product.

## Why Mitq AI was created

Many students need a learning experience that is more accessible, visual, and interactive than a traditional textbook. Mitq AI is designed to make studying feel less intimidating while still providing meaningful explanations, practice, feedback, and a clear path for progress.

The platform is intended for young learners, families, and educators who want a modern educational tool that supports independent study. It focuses on practical understanding instead of memorizing isolated answers.

## Main capabilities

- Interactive quizzes with four answer choices, instant feedback, progress tracking, and final results.
- School subjects such as mathematics, chemistry, biology, history, physics, and languages.
- A programming learning library covering approximately 30 programming languages, including Python, JavaScript, TypeScript, C, C++, Java, Go, Rust, PHP, Kotlin, Swift, SQL, and others.
- Structured programming references with concepts, examples, syntax, exercises, and practical foundations.
- Multilingual content and interface support for Armenian, Russian, and English learning experiences.
- AI study assistance for explanations, questions, revision, and learning guidance.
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

- Firebase Identity Toolkit for account registration, login, and token validation.
- Gemini native API for AI responses.
- OpenAI-compatible AI providers such as Groq and OpenRouter as additional providers.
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
- `POST /api/ai/chat` with a Firebase bearer token

The deployment configuration is available in [`render.yaml`](./render.yaml). Environment variables are documented in [`backend/.env.example`](./backend/.env.example). Private `.env` files and API keys must never be committed to GitHub.

## Project documentation

- [`backend/README.md`](./backend/README.md) — backend architecture, API, and deployment configuration.
- [`FRONTEND_QUIZ_AND_PROGRAMMING.md`](./FRONTEND_QUIZ_AND_PROGRAMMING.md) — quiz behavior and programming reference structure.

## License

Mitq AI is distributed under the MIT License. See [`LICENSE`](./LICENSE).
