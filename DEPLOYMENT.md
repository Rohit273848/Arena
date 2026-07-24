# ⚔️ AI Arena - Production Deployment Guide

Welcome to the definitive, beginner-friendly deployment guide for **AI Arena**. This guide assumes **zero prior deployment experience** and will take you step-by-step from local development code to a fully functioning, secure, and production-ready full-stack application deployed on the cloud.

---

## 1. Deployment Overview

### Deployment Architecture

AI Arena uses a decoupled, full-stack microservices-inspired architecture:

- **Frontend**: A React 19 single-page application built with Vite and Tailwind CSS.
- **Backend**: A Node.js Express 5 REST API built with TypeScript and LangChain / LangGraph.
- **AI Service Cloud**: External AI provider APIs (Google Gemini, Mistral AI, Cohere).

```
                      +----------------------------------+
                      |         GitHub Repository        |
                      |  (Rohit273848/Arena - main)      |
                      +----------------+-----------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
      +-------------------------+             +-------------------------+
      |      Vercel Cloud       |             |      Render Cloud       |
      |   (Frontend Hosting)    |             |    (Backend Service)    |
      |  React 19 + Vite Static |             | Node.js / Express 5 API |
      +------------+------------+             +------------+------------+
                   |                                       |
                   |       HTTPS REST API Requests         |
                   +-------------------------------------->|
                                                           |
                                             +-------------+-------------+
                                             |  LangGraph Orchestrator   |
                                             +------+-------------+------+
                                                    |             |
                                 +------------------+             +------------------+
                                 |                                                   |
                                 v                                                   v
                     +-----------------------+                           +-----------------------+
                     |    Google AI Studio   |                           |    Mistral AI Cloud   |
                     | (Gemini Flash Judge)  |                           | (mistral-medium)      |
                     +-----------------------+                           +-----------------------+
                                 ^                                                   ^
                                 |               +-----------------------+           |
                                 +---------------+   Cohere AI Cloud     +-----------+
                                                 |  (command-a-03-2025)  |
                                                 +-----------------------+
```

### Why Frontend is Deployed on Vercel
1. **Global Content Delivery Network (CDN)**: Vercel serves static frontend assets (HTML, CSS, JavaScript) from edge nodes distributed across hundreds of data centers worldwide, ensuring sub-100ms load times.
2. **First-Class Vite & React Support**: Vercel automatically detects Vite configurations, handles optimized static asset bundling, and provides zero-config preview deployments for git branches.
3. **Automated SSL & Custom Domains**: Every Vercel deployment receives instant, free HTTPS certificates and automatic SSL renewal.

### Why Backend is Deployed on Render
1. **Long-Running Server Support**: Unlike serverless functions with strict execution timeouts (often 10–15 seconds), Render Web Services support long-running Node.js processes required when executing parallel multi-LLM workflows.
2. **Environment Variable & Secrets Security**: Render provides isolated environment variable storage, preventing sensitive AI provider keys from leaking to client devices.
3. **Automatic Webhook Redeployment**: Render connects directly with GitHub to trigger automatic builds upon pushing changes to the repository.

### How Frontend Communicates with Backend
- The frontend sends `POST` requests from the client's browser to the backend REST endpoint (`/api/arena`).
- Communication is secured via **HTTPS** protocol.
- **Cross-Origin Resource Sharing (CORS)** is configured on the backend to allow requests exclusively from authorized Vercel frontend domains.
- The request body contains the user's technical prompt: `{"question": "..."}`.
- The backend executes the LangGraph workflow, queries Mistral AI, Cohere, and Google Gemini Flash, and returns structured JSON containing generated code and judge evaluation metrics.

### Database Hosting Explanation
- **Current State**: AI Arena operates **statelessly per session**. Prompts, LLM solutions, and judge evaluations are processed in memory during the request lifecycle. No database instance (such as MongoDB Atlas or PostgreSQL) is required for the application to function in production.
- **Scalability Note**: If you choose to extend AI Arena with features such as prompt history, user login, or leaderboards, you can provision a free MongoDB Atlas cluster or Supabase PostgreSQL database and attach the connection URI via Render environment variables.

---

## 2. Prerequisites

Before starting the deployment process, ensure you have the required local software installed and cloud accounts created.

### Local Software Requirements
- **Git**: Version Control System (`git --version` >= 2.30)
- **Node.js**: Long Term Support (LTS) version (`node -v` >= v18.0.0, recommended v20 or v22)
- **npm**: Node Package Manager (`npm -v` >= 9.0.0)

### Cloud Accounts Required

| Service | Purpose | Cost | Account Setup URL |
| :--- | :--- | :--- | :--- |
| **GitHub** | Source Code Hosting & Version Control | Free | [github.com/signup](https://github.com/signup) |
| **Render** | Node.js Express Backend Hosting | Free Tier Available | [render.com/register](https://render.com/register) |
| **Vercel** | React 19 Frontend Hosting | Free Tier Available | [vercel.com/signup](https://vercel.com/signup) |
| **Google AI Studio** | Gemini Flash API Key (AI Judge) | Free Tier Available | [aistudio.google.com](https://aistudio.google.com/) |
| **Mistral AI Platform** | Mistral AI API Key (Model 1) | Pay-as-you-go / Credits | [console.mistral.ai](https://console.mistral.ai/) |
| **Cohere Dashboard** | Cohere API Key (Model 2) | Free Trial Tier Available | [dashboard.cohere.com](https://dashboard.cohere.com/) |

---

### Step-by-Step Account & API Key Creation

#### 1. GitHub Account
1. Visit [github.com/signup](https://github.com/signup).
2. Enter your email, create a secure password, and choose a username.
3. Complete the verification puzzle and confirm your email code.

#### 2. Render Account
1. Visit [render.com/register](https://render.com/register).
2. Click **Sign Up with GitHub** (this simplifies repository authorization).
3. Authorize Render to access your GitHub profile.

#### 3. Vercel Account
1. Visit [vercel.com/signup](https://vercel.com/signup).
2. Select **Hobby (Free)** account type.
3. Click **Continue with GitHub** to link your repository provider.

#### 4. Google Gemini API Key
1. Navigate to [Google AI Studio](https://aistudio.google.com/).
2. Sign in with your Google account.
3. Click **Get API Key** in the left sidebar.
4. Click **Create API key in new project**.
5. Copy the generated key (`AIzaSy...`) and store it securely.

#### 5. Mistral AI API Key
1. Navigate to [console.mistral.ai](https://console.mistral.ai/).
2. Create an account or log in.
3. Navigate to **API Keys** under your user profile.
4. Click **Create new key**, name it `AI Arena Production`, copy the key, and store it.

#### 6. Cohere API Key
1. Navigate to [dashboard.cohere.com](https://dashboard.cohere.com/).
2. Create an account or log in.
3. Navigate to **API Keys** in the dashboard navigation menu.
4. Copy your **Trial API Key** or generate a production key.

---

## 3. Project Preparation

Follow these steps to clean, test, and verify the repository on your local machine before pushing to production.

### Step 3.1: Clean Previous Build Artifacts
Clean temporary build directories to avoid caching stale dependencies:

```bash
# From project root directory
# Windows (PowerShell)
Remove-Item -Recurse -Force Frontend/node_modules, Frontend/dist, Backend/node_modules -ErrorAction SilentlyContinue

# macOS / Linux
rm -rf Frontend/node_modules Frontend/dist Backend/node_modules
```

### Step 3.2: Install Dependencies

#### Backend Dependencies
```bash
# Navigate to Backend folder
cd Backend

# Install production and development packages
npm install
```
*Expected Output:*
```text
added 245 packages, and audited 246 packages in 12s
found 0 vulnerabilities
```

#### Frontend Dependencies
```bash
# Navigate back to root and into Frontend folder
cd ../Frontend

# Install frontend packages
npm install
```
*Expected Output:*
```text
added 189 packages, and audited 190 packages in 8s
found 0 vulnerabilities
```

### Step 3.3: Verify Production Builds

#### Test Frontend Build
```bash
cd Frontend
npm run build
```
*Expected Output:*
```text
> frontend@0.0.0 build
> vite build

transforming (142) index.html
✓ 142 modules transformed.
dist/index.html                  0.48 kB │ gzip:  0.31 kB
dist/assets/index-B1z9xL.css    18.42 kB │ gzip:  4.12 kB
dist/assets/index-C8a7xK.js    412.30 kB │ gzip: 128.95 kB
✓ built in 3.45s
```

#### Test Local Execution
1. Start Backend:
   ```bash
   cd Backend
   npm run dev
   ```
   *Expected Output:* `Server running on port 3000`

2. Start Frontend (in a second terminal):
   ```bash
   cd Frontend
   npm run dev
   ```
   *Expected Output:* `VITE v7.1.7 ready in 240 ms ➜ Local: http://localhost:5173/`

3. Open `http://localhost:5173` in your browser and submit a prompt to verify local connectivity.

---

## 4. Environment Variables

Environment variables isolate configuration settings and secret API credentials from public source code.

### Master Environment Variables Table

| Variable Name | Component | Required | Description | Example / Recommended Production Value |
| :--- | :--- | :---: | :--- | :--- |
| `PORT` | Backend | Optional | Port for Express server execution (Render sets automatically). | `10000` |
| `NODE_ENV` | Backend | Recommended | Defines execution context (`development` vs `production`). | `production` |
| `CLIENT_URLS` | Backend | **Yes** | Comma-separated list of allowed origin URLs for CORS security. | `https://your-app.vercel.app` |
| `GOOGLE_API_KEY` | Backend | **Yes** | Google AI Studio API Key for Gemini Flash AI Judge. | `AIzaSyB12345...` |
| `MISTRAL_API_KEY` | Backend | **Yes** | Mistral AI API key for Mistral Medium solution generator. | `JdIkyguf9876...` |
| `COHERE_API_KEY` | Backend | **Yes** | Cohere API key for Cohere Command solution generator. | `cohere_vL1234...` |
| `VITE_API_URL` | Frontend | **Yes** | Deployed backend service URL used by React to make API requests. | `https://your-backend.onrender.com` |
| `VITE_PORT` | Frontend | Optional | Port for local Vite dev server. | `5173` |

---

### File Templates

#### Backend `.env.example` (`Backend/.env.example`)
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

#### Frontend `.env.example` (`Frontend/.env.example`)
```env
# Backend API URL
# Local Dev: http://localhost:3000
# Production (Vercel): https://your-backend-domain.onrender.com
VITE_API_URL=http://localhost:3000

# Frontend Development Server Port (Optional)
VITE_PORT=5173
```

> [!CAUTION]
> **NEVER COMMIT PRIVATE `.env` FILES TO GIT.**
> Verify that both `Backend/.gitignore` and `Frontend/.gitignore` contain `.env` and `.env.local` entries before pushing code to GitHub.

---

## 5. Deploy Backend to Render

Follow these exact steps to deploy the Express backend to Render Web Services.

### Step 5.1: Create Render Web Service
1. Log in to your [Render Dashboard](https://dashboard.render.com/).
2. Click the **New +** button in the top right corner and select **Web Service**.
3. Select **Build and deploy from a Git repository** and click **Next**.
4. If you have not connected GitHub, click **Connect Account** and select the repository: `Rohit273848/Arena` (or your repository fork).

### Step 5.2: Configure Web Service Settings

Fill in the configuration parameters as follows:

| Field | Value | Explanation |
| :--- | :--- | :--- |
| **Name** | `ai-arena-backend` | The name of your service (generates URL: `ai-arena-backend.onrender.com`). |
| **Region** | `Oregon (US West)` or nearest | Choose the region closest to your expected users or AI provider endpoints. |
| **Branch** | `main` | The Git branch to deploy. |
| **Root Directory** | `Backend` | **CRITICAL**: Informs Render that backend files reside in the subfolder `/Backend`. |
| **Runtime** | `Node` | Specifies Node.js execution environment. |
| **Build Command** | `npm install` | Command executed by Render to install node packages. |
| **Start Command** | `npx tsx server.ts` | Command executed by Render to launch Express server. |
| **Instance Type** | `Free` | Select Free tier ($0/month) for testing or Starter for 24/7 uptime. |

### Step 5.3: Add Environment Variables on Render
Scroll down to the **Environment Variables** section on the Render setup screen and click **Add Environment Variable** for each of the following:

1. `NODE_ENV` = `production`
2. `CLIENT_URLS` = `http://localhost:5173` *(We will update this with the real Vercel URL in Section 7)*
3. `GOOGLE_API_KEY` = `<your_google_gemini_api_key>`
4. `MISTRAL_API_KEY` = `<your_mistral_api_key>`
5. `COHERE_API_KEY` = `<your_cohere_api_key>`

*(Note: Render automatically injects `PORT=10000`. You do not need to manually set `PORT` unless desired).*

### Step 5.4: Configure Health Check Path
1. Expand **Advanced Settings**.
2. Set **Health Check Path** to `/`.
3. Render will send periodic `GET /` HTTP requests. When the server responds with `{ "status": "ok" }`, Render marks the deployment as Healthy.

### Step 5.5: Deploy and Monitor Logs
1. Click **Create Web Service**.
2. Render will start the initial build process. You can view progress under the **Logs** tab.

*Expected Log Stream:*
```text
==> Downloading cache...
==> Uploading build...
==> Running build command 'npm install'...
added 245 packages in 10s
==> Build successful 🎉
==> Deploying...
==> Running 'npx tsx server.ts'
Server running on port 10000
==> Service is live 🎉
```

### Step 5.6: Verify Backend Deployment
Once the status changes to **Live**, copy your Render service URL (e.g., `https://ai-arena-backend.onrender.com`).

Open your terminal or browser and verify:

```bash
curl https://ai-arena-backend.onrender.com/
```

*Expected JSON Response:*
```json
{
  "status": "ok",
  "message": "AI Arena backend is running"
}
```

---

## 6. Deploy Frontend to Vercel

Follow these exact steps to deploy the React Vite frontend to Vercel.

### Step 6.1: Import Project to Vercel
1. Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New...** -> **Project**.
3. Under **Import Git Repository**, locate your repository (`Rohit273848/Arena`) and click **Import**.

### Step 6.2: Configure Project Settings

On the deployment setup screen, set the following options:

1. **Framework Preset**: Select **Vite** (Vercel usually autodetects this).
2. **Root Directory**: Click **Edit** next to Root Directory and select the **`Frontend`** folder.
3. **Build and Output Settings**:
   - **Build Command**: `npm run build` (or `vite build`)
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 6.3: Add Frontend Environment Variables
Expand the **Environment Variables** section and add:

- **Name**: `VITE_API_URL`
- **Value**: `https://ai-arena-backend.onrender.com` *(Use your exact Render backend URL from Section 5.6 without trailing slash)*

### Step 6.4: Deploy Frontend
1. Click **Deploy**.
2. Vercel will build the frontend assets, execute Vite compilation, and push static files to the global edge network.

*Expected Deployment Summary:*
```text
Building...
✓ Inspecting build output
✓ Vite v7.1.7 building for production...
✓ transform page modules
✓ dist/index.html (0.48 kB)
✓ Deployment completed!
```

3. Vercel will output your production deployment domain (e.g., `https://ai-arena-frontend.vercel.app`).

---

## 7. Connect Frontend to Backend

Now that both services are deployed, we must complete the two-way connection by configuring CORS and validating live API communication.

### Step 7.1: Update Allowed CORS Origins in Render
1. Open your [Render Dashboard](https://dashboard.render.com/).
2. Select your `ai-arena-backend` web service.
3. Click **Environment** in the left sidebar menu.
4. Locate `CLIENT_URLS`.
5. Update value from `http://localhost:5173` to your real Vercel URL:
   `https://ai-arena-frontend.vercel.app`
   *(If you have multiple origins or custom domains, separate them with commas: `https://ai-arena-frontend.vercel.app,https://mycustomdomain.com`)*
6. Click **Save Changes**. Render will automatically redeploy the web service.

### Step 7.2: Verify Frontend API Configuration in Vercel
1. Open your [Vercel Dashboard](https://vercel.com/dashboard).
2. Select your frontend project (`ai-arena-frontend`).
3. Navigate to **Settings** -> **Environment Variables**.
4. Confirm `VITE_API_URL` is set to `https://ai-arena-backend.onrender.com`.
5. If you modified `VITE_API_URL`, go to the **Deployments** tab, click **...** next to the latest deployment, and click **Redeploy**.

### Step 7.3: Test End-to-End API Communication
1. Open `https://ai-arena-frontend.vercel.app` in your web browser.
2. Open Developer Tools (`F12` or `Ctrl + Shift + I` / `Cmd + Option + I`).
3. Switch to the **Network** tab.
4. Select a prompt (e.g., *"Write a Python script to calculate Fibonacci sequence"*).
5. Click **Compare Models**.
6. Verify:
   - UI enters `LOADING` state with shimmering battle animations.
   - Network tab records a `POST` request to `https://ai-arena-backend.onrender.com/api/arena` with Status `200 OK`.
   - Both Mistral AI and Cohere solutions render side-by-side.
   - Google Gemini scorecards and verdict appear with numerical scores.

---

## 8. Custom Domain (Optional)

If you own a custom domain (e.g., `www.aiarena.com`), you can link it directly to your Vercel deployment.

### Step 8.1: Add Domain on Vercel
1. Go to **Vercel Dashboard** -> **Project Settings** -> **Domains**.
2. Enter your custom domain name (e.g., `aiarena.com` or `app.aiarena.com`) and click **Add**.

### Step 8.2: Configure DNS Records at your Domain Registrar
Log in to your domain registrar (Namecheap, GoDaddy, Cloudflare, Google Domains) and add the recommended DNS records provided by Vercel:

| Type | Name / Host | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A Record** | `@` | `76.76.21.21` | Automatic / 300s |
| **CNAME** | `www` | `cname.vercel-dns.com.` | Automatic / 300s |

### Step 8.3: SSL Provisioning
- Once DNS records propagate (typically 5–15 minutes), Vercel automatically issues a free SSL certificate from **Let's Encrypt**.
- HTTPS will automatically enforce globally.
- Remember to add your new domain (`https://aiarena.com`) to `CLIENT_URLS` in Render!

---

## 9. Continuous Deployment Workflow

Both Render and Vercel are configured with automated GitHub Webhook triggers.

```
Local Code Edits ──► git commit -m "feat: updated UI" ──► git push origin main
                                                                 │
                                           ┌─────────────────────┴─────────────────────┐
                                           ▼                                           ▼
                              Render Webhook Triggered                    Vercel Webhook Triggered
                                           │                                           │
                                           ▼                                           ▼
                                 Backend Auto-Rebuild                        Frontend Auto-Rebuild
                               (`npx tsx server.ts`)                           (`npm run build`)
                                           │                                           │
                                           ▼                                           ▼
                                 Backend Live (Render)                       Frontend Live (Vercel)
```

1. Whenever you push code updates to the `main` branch on GitHub:
2. Vercel automatically detects changes in `/Frontend`, compiles Vite, and publishes an updated deployment edge bundle within ~60 seconds.
3. Render automatically detects changes in `/Backend`, runs `npm install`, and restarts the Node.js Express server.
4. Deployments feature zero downtime: previous builds remain active until the new container passes health check verification.

---

## 10. Production Checklist

Before sharing your application publicly, complete this comprehensive audit checklist:

- [ ] **`.env` files not committed**: Run `git status` to ensure `.env` and `.env.local` are not tracked.
- [ ] **`.env.example` files present**: `Backend/.env.example` and `Frontend/.env.example` exist for reference.
- [ ] **HTTPS Enabled**: Both Vercel and Render endpoints start with `https://`.
- [ ] **CORS Origin Whitelisted**: Render `CLIENT_URLS` contains the exact Vercel deployment domain.
- [ ] **AI API Keys Active**: Google Gemini, Mistral AI, and Cohere keys are valid and funded/active.
- [ ] **Render Root Directory**: Set to `Backend`.
- [ ] **Vercel Root Directory**: Set to `Frontend`.
- [ ] **Vercel Framework**: Set to `Vite`.
- [ ] **Render Health Check**: Set to `/` (responds with `{ "status": "ok" }`).
- [ ] **Hardcoded URLs Removed**: Code contains no hardcoded `localhost` links.
- [ ] **Front-to-Back Request Verified**: Browser network tab shows HTTP 200 responses from `/api/arena`.
- [ ] **Error Logging Active**: Server console logs uncaught exceptions without exposing secret keys.

---

## 11. Troubleshooting Guide

When deploying full-stack apps, unexpected errors can occur. Use this guide to identify, understand, and solve common issues quickly.

---

### Issue 1: CORS Error (`Access-Control-Allow-Origin`)
- **Problem**: Browser console displays: `Access to fetch at 'https://ai-arena-backend.onrender.com/api/arena' from origin 'https://ai-arena-frontend.vercel.app' has been blocked by CORS policy.`
- **Reason**: The Render backend configuration does not include the exact Vercel frontend URL in the `CLIENT_URLS` environment variable.
- **Solution**:
  1. Open Render Dashboard -> Select Backend -> **Environment**.
  2. Edit `CLIENT_URLS` and set: `https://ai-arena-frontend.vercel.app` (do not include trailing slashes or quotes).
  3. Save changes and wait for Render redeployment.
- **Verification**: Refresh frontend and retry prompt; console CORS error disappears.

---

### Issue 2: Render Build Failed (`Module Not Found` / `Cannot find package`)
- **Problem**: Render deployment logs show: `Error: Cannot find module 'express'` or `Cannot find module '@langchain/google'`.
- **Reason**: Dependencies are missing from `Backend/package.json` or Render Root Directory was incorrectly set to project root instead of `Backend`.
- **Solution**:
  1. Ensure **Root Directory** in Render settings is explicitly set to `Backend`.
  2. Verify all required packages (`express`, `@langchain/google`, `cors`, `zod`, `dotenv`) are listed under `"dependencies"` in `Backend/package.json`.
- **Verification**: Trigger **Clear Cache & Deploy** on Render.

---

### Issue 3: Missing Environment Variable Error
- **Problem**: Backend crashes or logs: `Error: Missing required environment variable: GOOGLE_API_KEY`.
- **Reason**: AI Provider key is not defined in Render environment variables panel.
- **Solution**:
  1. Go to Render Dashboard -> **Environment**.
  2. Add key `GOOGLE_API_KEY` (and `MISTRAL_API_KEY`, `COHERE_API_KEY`) with valid API credentials.
- **Verification**: Backend starts cleanly without process crashes.

---

### Issue 4: API Returns 404 Not Found
- **Problem**: Frontend receives HTTP status `404 Not Found` when requesting `/api/arena`.
- **Reason**: `VITE_API_URL` variable in Vercel contains a typo or points to a non-existent path.
- **Solution**:
  1. In Vercel -> Settings -> Environment Variables, ensure `VITE_API_URL` is `https://ai-arena-backend.onrender.com`.
  2. Verify route `/api/arena` is properly registered in `Backend/src/app.ts`.
- **Verification**: Execute `curl -X POST https://ai-arena-backend.onrender.com/api/arena` in terminal.

---

### Issue 5: Internal Server Error (500) during AI Model Execution
- **Problem**: API request fails with status `500 Internal Server Error`.
- **Reason**: One of the external AI providers (Google Gemini, Mistral AI, or Cohere) rejected the API key, exceeded rate limits, or experienced API downtime.
- **Solution**:
  1. Check Render **Logs** tab to see exact error stack trace.
  2. Test individual API keys locally or inspect provider quota dashboards.
  3. Ensure API keys have no trailing whitespace or newline characters when pasted into Render.
- **Verification**: Check Render log output for successful LangGraph node execution messages.

---

### Issue 6: Render Service Cold Start Latency (Sleeping Free Tier)
- **Problem**: First prompt submission takes 30–50 seconds to complete after inactivity.
- **Reason**: Render Free Web Services spin down (go to sleep) after 15 minutes of zero incoming HTTP traffic. The initial request wakes up the service.
- **Solution**:
  - Upgrade Render instance to **Starter** ($7/mo) for 24/7 active memory.
  - Or use a free external uptime monitoring service (like UptimeRobot) to ping `GET /` every 10 minutes to keep instance awake.
- **Verification**: Subsequent prompt submissions respond instantly without cold-start delay.

---

### Issue 7: Vercel Build Error (`vite: command not found`)
- **Problem**: Vercel logs show: `sh: line 1: vite: command not found` or build fails during bundling.
- **Reason**: Vercel Root Directory was not set to `Frontend`, causing it to execute build in project root.
- **Solution**:
  1. Open Vercel -> Project Settings -> **General**.
  2. Set **Root Directory** to `Frontend`.
  3. Save and redeploy.
- **Verification**: Vercel log stream shows Vite executing successfully.

---

### Issue 8: Node Version Mismatch
- **Problem**: Deployment fails due to unsupported Node.js language syntax or features.
- **Reason**: Cloud provider defaults to an old Node version (e.g. Node 14 or 16).
- **Solution**:
  - In Render, add environment variable: `NODE_VERSION` = `20.18.0`.
  - In Vercel, navigate to Settings -> General -> **Node.js Version** and select `20.x`.
- **Verification**: Logs indicate Node v20 runtime execution.

---

### Issue 9: Process Exited with Code 1 on Render
- **Problem**: Render log displays `Exited with status 1` immediately after starting.
- **Reason**: Syntax error, broken import, or uncaught exception during startup (e.g., importing `.ts` file without extension resolution or tsx runner).
- **Solution**:
  - Verify Start Command is set to `npx tsx server.ts`.
  - Check relative imports in `Backend/src/app.ts` (e.g., `./config/config.js`).
- **Verification**: Render service status updates to **Live**.

---

### Issue 10: Environment Variables Not Loaded in Frontend
- **Problem**: React code reads `import.meta.env.VITE_API_URL` as `undefined`.
- **Reason**: Variable name in Vite must start with `VITE_` prefix (e.g. `VITE_API_URL`, not `API_URL`).
- **Solution**:
  - Rename variable to `VITE_API_URL` in Vercel settings.
  - Note: Vite bakes `VITE_` environment variables into static JS bundle at build time. Changing variable in Vercel requires triggering a **Redeploy**.
- **Verification**: `console.log(import.meta.env.VITE_API_URL)` displays configured URL.

---

### Issue 11: Frontend Cannot Reach Backend (Failed to Fetch)
- **Problem**: Browser console reports `TypeError: Failed to fetch` or `ERR_CONNECTION_REFUSED`.
- **Reason**: `VITE_API_URL` still points to `http://localhost:3000` in production.
- **Solution**:
  1. Open Vercel Dashboard -> Environment Variables.
  2. Change `VITE_API_URL` to your production Render URL (`https://ai-arena-backend.onrender.com`).
  3. Redeploy frontend.
- **Verification**: Inspect Network tab request headers to confirm request destination.

---

### Issue 12: Invalid API Key Error (Google / Mistral / Cohere)
- **Problem**: Backend logs `401 Unauthorized` or `Invalid API Key`.
- **Reason**: Key was pasted incorrectly or key has expired / disabled permissions.
- **Solution**:
  1. Regenerate API key from Google AI Studio, Mistral console, or Cohere dashboard.
  2. Update variable on Render and save changes.
- **Verification**: Test prompt in production frontend; full judge scorecard loads without auth errors.

---

### Issue 13: TypeScript Compilation / Import Error on Backend
- **Problem**: Render log shows `Cannot use import statement outside a module` or TS compilation error.
- **Reason**: `package.json` missing `"type": "module"` configuration.
- **Solution**:
  1. Ensure `Backend/package.json` contains `"type": "module"`.
  2. Start server using `npx tsx server.ts` which handles ES modules and TypeScript transpilation natively on the fly.
- **Verification**: Server initializes successfully on Render port `10000`.

---

## 12. Deployment Verification

Execute this step-by-step verification protocol to validate every layer of your live deployment:

### 1. Backend Health Check Verification
Send a GET request to your production backend root domain:
```bash
curl -i https://ai-arena-backend.onrender.com/
```
*Verification Check*: Returns `HTTP/2 200` with JSON body `{"status":"ok","message":"AI Arena backend is running"}`.

### 2. Frontend Assets Verification
Open your Vercel URL in an Incognito / Private browser window:
```text
https://ai-arena-frontend.vercel.app
```
*Verification Check*: Page loads in under 2 seconds, radial background glow renders, and prompt chips appear cleanly.

### 3. Full-Stack End-to-End Test
1. Click the prompt chip: `"Write a Python script to calculate Fibonacci sequence"`.
2. Click **Compare Models**.
3. *Verification Check*:
   - UI switches to `LOADING` state.
   - Response received in ~5–12 seconds.
   - Solution 1 (Mistral AI) renders in Left column with syntax highlighting.
   - Solution 2 (Cohere) renders in Right column with syntax highlighting.
   - AI Judge (Google Gemini Flash) header displays scores (0–10) and markdown reasoning verdict.

### 4. Browser Network & Security Audit
1. Open Browser Dev Tools -> **Network Tab**.
2. Filter by `arena`.
3. Select POST request to `/api/arena`.
4. *Verification Check*:
   - Request URL uses `https://`.
   - Response status is `200 OK`.
   - Response headers include: `Access-Control-Allow-Origin: https://ai-arena-frontend.vercel.app`.

---

## 13. Maintenance & Operational Procedures

### How to Update the Application
To release feature updates or bug fixes to production:

```bash
# Make code changes locally, then test
npm run build # inside Frontend
npx tsx server.ts # inside Backend

# Stage, commit, and push changes
git add .
git commit -m "feat: add user feedback system"
git push origin main
```
*Vercel and Render will automatically build and deploy your changes within 1–2 minutes.*

---

### How to Rollback a Bad Deployment

#### Rollback Frontend on Vercel
1. Go to **Vercel Dashboard** -> Select Project -> **Deployments**.
2. Locate the last known working deployment.
3. Click **...** menu on right side of deployment row.
4. Click **Instant Rollback**. Vercel will immediately route traffic back to that build.

#### Rollback Backend on Render
1. Go to **Render Dashboard** -> Select Backend -> **Events**.
2. Find the previous successful deployment event.
3. Click **Rollback** to reactivate the previous build image.

---

### How to Rotate API Keys
If an API key is accidentally exposed or compromised:

1. Generate a new key from Google AI Studio, Mistral, or Cohere.
2. Open **Render Dashboard** -> Backend Service -> **Environment**.
3. Update the corresponding key (`GOOGLE_API_KEY`, `MISTRAL_API_KEY`, or `COHERE_API_KEY`).
4. Click **Save Changes**. Render will automatically restart the server with new keys.
5. Revoke the old key on the provider's developer dashboard.

---

### How to Update Dependencies Safely
```bash
# Check for outdated packages in Backend
cd Backend
npm outdated

# Update safely to minor/patch versions
npm update

# Verify build locally before pushing
cd ../Frontend
npm outdated
npm update
npm run build
```

---

## 14. Security Best Practices

To safeguard your production application, adhere to these fundamental security principles:

1. **Protect Environment Secrets**:
   - Never commit credentials to version control.
   - Always verify `.gitignore` lists `.env`, `.env.local`, and `node_modules`.

2. **Restrict CORS to Trusted Domains**:
   - Avoid using wildcard `CLIENT_URLS=*` in production.
   - Explicitly list allowed frontend origin URLs in `CLIENT_URLS`.

3. **Validate and Sanitize Input**:
   - The backend validates prompt input length and string type before passing data to LLM graphs.
   - This prevents prompt injection attacks or unnecessary API token consumption.

4. **Enforce HTTPS Everywhere**:
   - Both Vercel and Render enforce TLS/HTTPS by default, protecting API payload tokens in transit from Man-in-the-Middle (MITM) inspection.

5. **Rate Limiting (Recommended Extension)**:
   - For high-traffic production deployments, integrate `express-rate-limit` middleware on `/api/arena` to prevent automated bot scraping or API quota exhaustion.

6. **Hide Internal Stack Traces**:
   - Set `NODE_ENV=production` on Render to ensure Express suppresses detailed internal stack traces from client HTTP error responses.

---

## 15. Final Deployment Roadmap

Below is your end-to-end deployment lifecycle roadmap for **AI Arena**:

```
                       LOCAL DEVELOPMENT
                              │
               1. Configure Backend & Frontend .env
               2. Verify `npm run dev` & `npm run build`
                              │
                              ▼
                       VERSION CONTROL
                              │
               3. Verify .gitignore excludes .env
               4. Git commit & push to GitHub `main`
                              │
                              ▼
                    BACKEND DEPLOYMENT (RENDER)
                              │
               5. Create Render Web Service (Root: Backend)
               6. Set Build: `npm install` | Start: `npx tsx server.ts`
               7. Add GOOGLE, MISTRAL, COHERE & CLIENT_URLS env vars
               8. Deploy & Verify `GET /` returns status 200
                              │
                              ▼
                   FRONTEND DEPLOYMENT (VERCEL)
                              │
               9. Import GitHub Repo to Vercel (Root: Frontend)
              10. Select Framework: Vite
              11. Add `VITE_API_URL` = Render Web Service URL
              12. Deploy & obtain Vercel production domain
                              │
                              ▼
                    CORS CONNECTION & AUDIT
                              │
              13. Update Render `CLIENT_URLS` with Vercel domain
              14. Test end-to-end prompt comparison in browser
              15. Audit Network tab & verify zero CORS/API errors
                              │
                              ▼
                      PRODUCTION READY 🚀
```

---

*Congratulations! You have successfully deployed **AI Arena** to production using industry best practices for full-stack applications.*
