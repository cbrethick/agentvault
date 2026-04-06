# AgentVault 🔐

> Fine-grained AI agent authorization powered by Auth0 Token Vault

AgentVault gives you a real-time control center to grant, revoke, and audit permissions for your AI agents — with step-up authentication for high-stakes actions like payments or deletions.

---

## 🚀 Quick Start

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/agentvault
cd agentvault
npm install
```

### 2. Set up Auth0 (free account)

1. Go to [auth0.com/signup](https://auth0.com/signup) → create a free account
2. Create a new **Application**:
   - Dashboard → Applications → Create Application
   - Name: `AgentVault`
   - Type: **Regular Web Application**
   - Click Create
3. In **Settings** tab, set:
   - Allowed Callback URLs: `http://localhost:3000/api/auth/callback`
   - Allowed Logout URLs: `http://localhost:3000`
   - Allowed Web Origins: `http://localhost:3000`
   - Click **Save Changes**
4. Copy your **Domain**, **Client ID**, and **Client Secret**

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
AUTH0_SECRET='run: openssl rand -hex 32'
AUTH0_BASE_URL='http://localhost:3000'
AUTH0_ISSUER_BASE_URL='https://YOUR_DOMAIN.auth0.com'
AUTH0_CLIENT_ID='YOUR_CLIENT_ID'
AUTH0_CLIENT_SECRET='YOUR_CLIENT_SECRET'
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deploy to Vercel (free)

```bash
npm install -g vercel
vercel
```

Then in Vercel dashboard → Settings → Environment Variables, add all 5 env vars.
Update `AUTH0_BASE_URL` to your Vercel URL (e.g. `https://agentvault.vercel.app`).
Also update Auth0 Callback/Logout URLs to use your Vercel URL.

---

## 🏗️ Architecture

```
User → Auth0 Login → Dashboard
         ↓
    Token Vault (Auth0)
         ↓
  ┌──────────────────────────┐
  │     AgentVault           │
  │  ┌─────────┐            │
  │  │ Agents  │ ← scopes   │
  │  └─────────┘            │
  │  ┌─────────┐            │
  │  │ Audit   │ ← actions  │
  │  └─────────┘            │
  │  ┌─────────┐            │
  │  │ Step-up │ ← MFA      │
  │  └─────────┘            │
  └──────────────────────────┘
```

### How Token Vault is used

- Each AI agent receives a **scoped token** stored in Auth0 Token Vault
- Tokens are **never stored in memory or environment variables** — fetched per-request
- High-risk actions trigger **step-up auth** — user must re-verify identity
- Step-up issues a **short-lived elevated token (5 min TTL)** scoped to that one action
- All token issuances and revocations are **audit logged**

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/page.tsx    # Main authenticated dashboard
│   ├── globals.css           # Design system
│   └── api/
│       ├── auth/[auth0]/     # Auth0 handler
│       ├── agents/           # Agent data + revoke
│       └── audit/            # Audit log
├── components/
│   ├── AgentCard.tsx         # Per-agent control panel
│   ├── AuditLog.tsx          # Action history table
│   └── StepUpModal.tsx       # Step-up auth flow
```

---

## 🔑 Key Features

| Feature | Description |
|---|---|
| **Token Vault** | Agent credentials stored in Auth0, never in app memory |
| **Scope control** | Each agent gets only the permissions it needs |
| **Step-up auth** | High-risk actions require MFA re-verification |
| **Instant revoke** | One click to cut off any agent's access |
| **Audit log** | Full history of every agent action with status |
| **Risk levels** | Agents rated low/medium/high based on scope sensitivity |

---

## 🛠️ Built With

- **Next.js 14** — App Router, API routes
- **Auth0 / @auth0/nextjs-auth0** — Authentication + Token Vault
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **Vercel** — Deployment

---

Built for the **Auth0 for AI Agents Hackathon** 2026
