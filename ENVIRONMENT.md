# Environment Variables & Deployment Guide

This document provides a comprehensive guide to all environment variables required for running and deploying the **AI Arena** application.

---

## 1. Backend Environment Variables (`Backend/.env`)

The backend is built with Node.js, Express, TypeScript, and LangChain.

| Variable Name | Required | Default / Example Value | Description |
| :--- | :---: | :--- | :--- |
| `PORT` | No | `3000` | Network port on which the Express server listens. |
| `NODE_ENV` | No | `development` | Runtime environment (`development`, `production`, `test`). |
| `CLIENT_URLS` | Yes (in prod) | `http://localhost:5173,http://localhost:5174,http://localhost:5175` | Comma-separated list of allowed frontend origins for CORS. |
| `GOOGLE_API_KEY` | Yes | `AQ.Ab8RN...` | API Key for Google Gemini model evaluation (`gemini-flash-latest`). |
| `MISTRAL_API_KEY` | Yes | `JdIkyguf...` | API Key for Mistral AI model (`mistral-medium-latest`). |
| `COHERE_API_KEY` | Yes | `cohere_vL...` | API Key for Cohere model (`command-a-03-2025`). |

### Backend `.env.example`
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Allowed CORS Origins (comma-separated string for multiple domains)
CLIENT_URLS=http://localhost:5173,http://localhost:5174,http://localhost:5175

# AI Provider API Keys
GOOGLE_API_KEY=your_google_gemini_api_key_here
MISTRAL_API_KEY=your_mistral_api_key_here
COHERE_API_KEY=your_cohere_api_key_here
```

---

## 2. Frontend Environment Variables (`Frontend/.env`)

The frontend is built with React and Vite. In Vite, environment variables exposed to client-side code **must** be prefixed with `VITE_`.

| Variable Name | Required | Default / Example Value | Description |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | Yes (in prod) | `http://localhost:3000` | Full base URL of the deployed backend server. |
| `VITE_PORT` | No | `5173` | Local development server port for Vite. |

### Frontend `.env.example`
```env
# Backend API URL
# Local Dev: http://localhost:3000
# Production (Vercel): https://your-backend-domain.onrender.com
VITE_API_URL=http://localhost:3000

# Frontend Development Server Port (Optional)
VITE_PORT=5173
```

---

## 3. Local Development Setup

1. **Backend**:
   ```bash
   cd Backend
   cp .env.example .env
   # Ensure GOOGLE_API_KEY, MISTRAL_API_KEY, and COHERE_API_KEY are properly populated
   npm run dev
   ```

2. **Frontend**:
   ```bash
   cd Frontend
   cp .env.example .env
   npm run dev
   ```

---

## 4. Production Deployment Instructions

### Deploying Backend to Render
1. Create a new **Web Service** on [Render](https://render.com/).
2. Connect your Git repository and set the root directory to `Backend`.
3. Set Build Command: `npm install`
4. Set Start Command: `npx tsx server.ts` (or `npm run dev`)
5. Under **Environment Variables**, add:
   - `PORT`: `10000` (or leave empty; Render automatically assigns `PORT`)
   - `NODE_ENV`: `production`
   - `CLIENT_URLS`: `https://your-frontend-app.vercel.app`
   - `GOOGLE_API_KEY`: `<your_key>`
   - `MISTRAL_API_KEY`: `<your_key>`
   - `COHERE_API_KEY`: `<your_key>`

### Deploying Frontend to Vercel
1. Create a new project on [Vercel](https://vercel.com/).
2. Connect your Git repository and set the root directory to `Frontend`.
3. Framework Preset: **Vite**.
4. Under **Environment Variables**, add:
   - `VITE_API_URL`: `https://your-backend-domain.onrender.com`
5. Deploy. The frontend will communicate seamlessly with your Render backend.
