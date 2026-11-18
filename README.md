# CodeLab AI — Collaborative Real-Time AI Coding Platform

> *"One room. One team. Infinite possibilities."*

CodeLab AI is an AI-powered collaborative coding platform where development teams can create rooms, invite teammates, chat in real time, generate code with Groq Cloud LLMs, edit code collaboratively with CRDT synchronization, and execute JavaScript directly in the browser via WebContainers.

---

## 📁 Repository Structure

```
codelab.ai/
├── backend/                       # Node.js / Express trusted backend API
│   ├── controllers/               # API route controllers (AI generation & quota)
│   ├── middleware/                # Firebase Auth verification & room authorization
│   ├── routes/                    # Express route definitions (/api/ai, /api/auth)
│   ├── services/                  # Firebase Admin, Groq SDK & model registry
│   ├── tests/                     # Automated security and architectural tests
│   ├── .env.example               # Backend environment template
│   ├── .gitignore                 # Backend-specific ignore rules
│   ├── package.json               # Backend dependencies & test scripts
│   └── server.js                  # HTTP server entrypoint
│
├── frontend/                      # React 19 + Vite + Tailwind CSS client
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── components/            # UI components (dashboard, workspace, landing)
│   │   ├── config/                # Firebase client SDK, axios & WebContainers
│   │   ├── context/               # User authentication & toast notifications
│   │   ├── screens/               # LandingPage, DashboardPage, WorkspacePage, Auth
│   │   ├── services/              # Auth, Room, Message, File, AI, Yjs sync services
│   │   └── types/                 # TypeScript interfaces for Firestore data models
│   ├── .env.example               # Frontend environment template
│   ├── .gitignore                 # Frontend-specific ignore rules
│   ├── package.json               # Frontend dependencies & Vite build
│   └── vite.config.js             # Vite configuration with Cross-Origin headers
│
├── .firebaserc                    # Firebase project mapping (`codelabai-65ea4`)
├── .gitattributes                 # Cross-platform line endings normalization
├── .gitignore                     # Root gitignore (secrets, node_modules, build outputs)
├── firebase.json                  # Firebase Emulator Suite & service configs
├── firestore.rules                # Production security rules for Firestore
├── firestore.indexes.json         # Composite indexes for messages & activity
├── storage.rules                  # Storage access rules & file size quotas
├── package.json                   # Root monorepo orchestration scripts
└── README.md                      # Project documentation
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Firebase CLI**: `npm install -g firebase-tools` (optional for emulator)

### 2. Environment Setup

#### A. Frontend
Copy the frontend environment template and verify your Firebase project credentials:
```bash
cd frontend
cp .env.example .env
```
*(Pre-configured with project `codelabai-65ea4`)*

#### B. Backend
Copy the backend environment template and configure your Groq Cloud API key:
```bash
cd backend
cp .env.example .env
```
Set `GROQ_API_KEY=gsk_...` in `backend/.env`.

---

## 🚀 Running the Application

You can run commands directly from the root repository:

```bash
# Run both Frontend and Backend concurrently from root:
npm run dev          # Starts Vite dev server (http://localhost:5173)
npm run dev:backend  # Starts Express API server (http://localhost:3000)

# Build the frontend production bundle:
npm run build

# Run the backend security test suite:
npm run test

# Launch the local Firebase Emulator Suite:
npm run emulators
```

---

## 🔒 Security Architecture

1. **Default-Deny Firestore Rules**: Access to rooms, messages, files, and execution sessions is strictly restricted to authenticated room members.
2. **Server-Side AI Inference**: Groq Cloud API keys are stored only on the backend and never exposed to client browsers.
3. **Model Whitelist Registry**: Backend strictly enforces approved models:
   - `openai/gpt-oss-20b` *(Default)*
   - `openai/gpt-oss-120b` *(Complex Architecture & Reasoning)*
   - `qwen/qwen3.8-27b` *(Algorithmic Code Generation)*
4. **Sandboxed Code Execution**: User code executes directly in the user's browser via WebContainers or a sandboxed runner, isolated from server infrastructure.
