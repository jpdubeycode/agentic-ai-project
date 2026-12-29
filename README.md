# AutoMate AI

Build your own AI agents that can send email, manage your calendar, publish to Instagram and analyze images. Emails are sent only after you approve them.

**Live demo:** https://agentic-ai-project-2-f9vh.onrender.com

> The backend runs on a free instance, so the first request can take 50 seconds or more. Google has not verified this app yet, so you will see a warning when you connect Gmail or Calendar.

## Features

- Google sign-in with Firebase Authentication
- Custom agents with their own instructions, model, temperature and tools
- Gmail: list, read and send, with approval before sending
- Google Calendar: list and create events
- Instagram image publishing
- Image analysis with Gemini
- General AI chat
- Credits system with Razorpay payments

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS, shadcn, Redux Toolkit, React Router |
| Backend | Node.js, Express |
| AI | LangGraph, LangChain, Groq, Google Gemini, Model Context Protocol (MCP) |
| Database | MongoDB (Mongoose) |
| Services | Firebase, Google APIs, Instagram API, Cloudinary, Razorpay |

## Project structure

```
backend/
  config/        database, Firebase, Google OAuth, Razorpay, checkpointer
  controllers/   request handlers
  mcp/           MCP server and client
  models/        Mongoose models
  routes/        API routes
  services/      LangGraph agent and chat graphs
  index.js       entry point
frontend/
  src/           pages, components, features, Redux store
```

## Getting started

### Prerequisites

- Node.js 22 or later
- A MongoDB database
- A Firebase project with Google sign-in enabled
- A Google Cloud OAuth client with the Gmail and Calendar APIs enabled
- API keys for Groq and Gemini
- Optional: Instagram (Meta), Cloudinary and Razorpay accounts

### 1. Clone and install

```bash
git clone https://github.com/jpdubeycode/agentic-ai-project.git
cd agentic-ai-project
cd backend && npm install
cd ../frontend && npm install
```

### 2. Backend environment

Create `backend/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
FRONTEND_URL=http://localhost:5173

MONGODB_URI=
JWT_SECRET=
ENCRYPTION_KEY=
AUTOMATE_MCP_SECRET=

GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-120b
GOOGLE_API_KEY=
GEMINI_VISION_MODEL=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=http://localhost:5000/api/integrations/google/callback

INSTAGRAM_APP_ID=
INSTAGRAM_APP_SECRET=
INSTAGRAM_CONFIG_ID=
INSTAGRAM_REDIRECT_URI=
INSTAGRAM_GRAPH_VERSION=
INSTAGRAM_ACCESS_TOKEN=
INSTAGRAM_ACCOUNT_ID=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

`ENCRYPTION_KEY` must be 64 hex characters. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Download a Firebase service account key and save it as `backend/serviceAccountKey.json`.

### 3. Frontend environment

Create `frontend/.env`:

```env
VITE_SERVER_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

To use your own Firebase project, also update the config in `frontend/src/firebase.js`.

### 4. Run

```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

Open http://localhost:5173.

## API overview

| Route | Purpose |
|---|---|
| `/api/auth` | Login, logout, current user |
| `/api/agents` | Create, read, update and delete agents |
| `/api/agent-chat` | Chat with an agent, approve emails |
| `/api/chat` | General AI chat |
| `/api/integrations` | Connect and disconnect Google and Instagram |
| `/api/payment` | Create and verify Razorpay orders |

## Deployment (Render)

**Backend (Web Service)**

- Root directory: `backend`
- Build command: `npm install`
- Start command: `node index.js`
- Add the backend variables, using your live URLs
- Add `serviceAccountKey.json` as a Secret File

**Frontend (Static Site)**

- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Add the `VITE_` variables
- Add a rewrite from `/*` to `/index.html`

Also add the frontend domain to Firebase Authorized domains, and the backend callback URL to your Google OAuth redirect URIs.

## Security

Never commit `.env` files or `serviceAccountKey.json`. If a secret is ever pushed, revoke it and create a new one.

## Author

[jpdubeycode](https://github.com/jpdubeycode)