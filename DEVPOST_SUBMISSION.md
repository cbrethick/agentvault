# DEVPOST SUBMISSION — AgentVault

---

## About the project

### What inspired us

AI agents are increasingly being trusted to act on our behalf — sending emails, booking meetings, initiating payments. But the tooling to control *what* they can do has been almost nonexistent. There's no dashboard that shows you "this agent sent 47 requests today using your email credentials." There's no way to step in and say "you need my approval before wiring $4,200."

We built AgentVault because the future of AI agents depends on trust — and trust requires **visibility, control, and the ability to say no**.

---

### What we built

AgentVault is a real-time **AI agent authorization control center** powered by Auth0 Token Vault.

It lets you:

- 🔍 **See exactly what each agent can do** — scopes are listed per agent, not buried in config files
- ⚡ **Revoke any agent's token instantly** — one click cuts off access; Token Vault handles the invalidation
- 🛡️ **Require step-up authentication for high-risk actions** — payments, deletions, and bulk sends trigger an MFA challenge before the agent gets an elevated token
- 📋 **Audit every action** — a full log of what each agent did, what scope it used, and whether it was allowed, denied, or escalated

**The core insight**: agents should operate like contractors with access badges — scoped to what they need, auditable at all times, and unable to enter restricted areas without explicit approval.

---

### How we built it

**Stack:**
- Next.js 14 (App Router) — frontend + API routes
- `@auth0/nextjs-auth0` — authentication, session management
- Auth0 Token Vault — credential storage and token lifecycle
- TypeScript + Tailwind CSS
- Vercel — deployment

**Auth0 Token Vault integration:**

Each AI agent in AgentVault is assigned a set of OAuth scopes when it's registered. Those scopes — and the credentials backing them — are stored in **Token Vault**, not in environment variables or application memory.

When an agent wants to perform an action:
1. It requests a token from Token Vault for the specific scope
2. Token Vault validates the agent's identity and scope entitlement
3. A short-lived token is issued (TTL: 1 hour for normal actions)

For **high-stakes actions** (payments, mass sends, deletions):
1. The agent's request is flagged and paused
2. The dashboard surfaces a **step-up modal** to the user
3. The user re-authenticates via Auth0 MFA
4. Auth0 issues a scoped elevated token with **5-minute TTL** — enough for one operation
5. The action proceeds (or is denied) and is logged

Token **revocation** calls the Auth0 Management API to delete the credential from Token Vault, immediately invalidating the agent — no deployment needed, no config change.

---

### Challenges we faced

**1. Making step-up feel native, not scary**
Step-up authentication can feel like a roadblock. We spent time designing the modal so it clearly explains *why* the approval is needed, *what* the agent is trying to do, and *what* issuing the token means (5-min TTL, logged, auditable). The goal was confidence, not friction.

**2. Token lifecycle UX**
Showing token expiry countdowns in real time, and helping users understand what "revoke" actually does at the Token Vault level — this required careful UI copy and design. We added the "Details" expansion panel on each agent card specifically for this.

**3. Scope granularity**
Deciding how granular scopes should be was a real design challenge. Too coarse (`write:*`) and the security model is meaningless. Too fine (`send:email:to:specific-domain`) and it becomes impossible to manage. We landed on action-level scopes (`send:email`, `write:calendar`, `read:finance`) as the right abstraction for most agent use cases.

---

### What we learned

- Token Vault dramatically simplifies the hardest part of agent auth: credential rotation and revocation. Without it, you're either storing secrets in env vars (risky) or building your own vault (expensive).
- Step-up authentication is underused in AI agent systems. It's the right pattern for the "human in the loop" moment that high-stakes agentic workflows need.
- Most developers building AI agents have not thought carefully about **what happens when an agent misbehaves** or is compromised. Revocation needs to be one click, not a code change.

---

### What's next

- **Webhook alerts** — notify via Slack when a step-up is triggered
- **Scope recommendations** — analyze agent behavior and suggest tightening over-permissioned scopes
- **Agent-to-agent delegation** — allow one agent to request a sub-token from another with reduced scope
- **Auth0 Actions integration** — run custom logic on every token request (e.g., rate limiting, geo-fencing)

---

## ## Bonus Blog Post

### Teaching AI Agents to Ask for Permission

There's a quiet assumption baked into most AI agent demos: the agent has access to everything it needs, and that's fine because it's smart enough not to abuse it.

I stopped believing that after I watched a Calendar Agent — during testing — enthusiastically book 14 meetings in a row because I asked it to "find time for my weekly syncs." It wasn't malicious. It was just thorough. And it had `write:calendar` scope with no guardrails.

That's the moment AgentVault started taking shape.

The central idea is borrowed from enterprise security: **least privilege**. Give the agent exactly the access it needs for exactly the task at hand. No more. And make it revocable the moment something goes sideways.

Auth0 Token Vault turned out to be the right foundation. The thing I kept running into before Token Vault was: where do you actually store agent credentials? Environment variables felt wrong — they don't rotate, they don't scope, and one leaked `.env` file hands an attacker your agent's full access. Token Vault solves this cleanly. Credentials live in Auth0's infrastructure, are fetched at request time, and can be revoked without touching a single line of code.

The step-up auth pattern was the real unlock for high-stakes operations. The idea: an agent can proceed autonomously for low-risk actions, but the moment it wants to do something irreversible — send a payment, delete records, email 500 people — it pauses and puts the decision back in the human's hands. Auth0 issues a 5-minute elevated token if you approve. That's it. One operation, then the elevated access expires automatically.

Building the audit log forced me to think clearly about what "visibility" actually means in an agentic system. It's not enough to know that an agent *ran*. You need to know what scope it exercised, on what resource, at what time, and what the outcome was. That's the level of auditability that makes agents trustworthy in professional contexts.

The thing I'd tell any developer building AI agents: **authorization is not a feature you add later**. It's the foundation. Build the control plane first, then give your agents the keys.

---

## Built with

- Next.js
- Auth0
- @auth0/nextjs-auth0
- TypeScript
- Tailwind CSS
- Vercel
- Lucide React

---

## Try it out

- **Live demo**: https://agentvault.vercel.app
- **GitHub**: https://github.com/YOUR_USERNAME/agentvault
