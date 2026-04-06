# 🎬 AgentVault — Video Demo Script
# Target: under 3 minutes | Record screen + voiceover

---

## SECTION 1 — HOOK (0:00–0:20)

**[Screen: Landing page of AgentVault at localhost:3000]**

SPEAK:
"AI agents are getting powerful. They can send your emails, book your meetings,
even handle payments. But here's the question nobody's asking:
*who's watching what they do?*

This is AgentVault — a real-time authorization control center for AI agents,
powered by Auth0 Token Vault."

---

## SECTION 2 — THE PROBLEM (0:20–0:40)

**[Screen: Still on landing page, scroll through the 4 feature cards]**

SPEAK:
"When an agent acts on your behalf, it needs credentials.
Most developers store those in environment variables — which means
one leaked file gives an attacker full, permanent access.

AgentVault solves this with Auth0 Token Vault:
credentials are stored in Auth0, scoped per agent, 
and can be revoked instantly — without touching any code."

---

## SECTION 3 — LOGIN DEMO (0:40–0:55)

**[Action: Click "Sign in with Auth0" → Auth0 login screen → log in → redirected to dashboard]**

SPEAK:
"Let me sign in. Auth0 handles authentication — and once I'm in,
AgentVault loads my agents and their current permissions."

---

## SECTION 4 — DASHBOARD TOUR (0:55–1:30)

**[Screen: Dashboard with 4 agent cards visible]**

SPEAK:
"Here's my agent control center. I have four agents running:
Research, Email, Calendar, and Finance.

Each card shows me:
— what scopes the agent has been granted
— what it did last, and when
— its risk level — low, medium, or high
— and how long until its Token Vault token expires

[Point to the scope pills on the Email agent]

Notice the Email Agent has 'send:email' scope — but it does NOT have
'delete:email'. That's intentional. Least privilege."

**[Action: Click "Details" on the Research Agent]**

SPEAK:
"If I expand an agent, I can see its Token Vault details —
the agent ID, the token expiry time, and every scope it holds."

---

## SECTION 5 — STEP-UP AUTH (1:30–2:10)

**[Screen: Finance Agent card, which shows the yellow warning banner]**

SPEAK:
"Here's where it gets interesting. The Finance Agent
tried to initiate a wire transfer for $4,200.

That's a high-stakes, irreversible action — so AgentVault
paused it and is asking for my approval.

[Click "Review" on the Finance Agent card]

A step-up modal appears. It tells me exactly what the agent wants to do.
It explains that Auth0 will issue a short-lived elevated token —
5 minutes TTL, scoped only to this one action.

I need to verify my identity first.

[Type a PIN into the input field, click Verify]

Auth0 step-up authentication verifies me. Now I can approve or deny.

[Click "Approve & issue token"]

Approved. Auth0 Token Vault issues the elevated token.
The agent proceeds. The action is logged."

---

## SECTION 6 — INSTANT REVOKE (2:10–2:35)

**[Screen: Back to agent cards, click "Revoke token" on Email Agent]**

SPEAK:
"Say I notice the Email Agent is behaving strangely —
sending more messages than expected.

One click: Revoke token.

[Click "Yes, revoke"]

Done. Auth0 Token Vault immediately invalidates the credential.
The agent is cut off — no code change, no redeployment.

This is the power of storing credentials in Token Vault
instead of environment variables."

---

## SECTION 7 — AUDIT LOG (2:35–2:55)

**[Click "Audit Log" tab]**

SPEAK:
"Finally, the audit log. Every agent action is recorded here —
what scope was used, what happened, and the outcome.

Green means the action was within granted scopes and allowed.
Yellow means step-up was required and a human approved it.
Red means the action was out of scope and blocked by Token Vault.

This is the transparency layer that makes AI agents
trustworthy in real-world applications."

---

## SECTION 8 — CLOSE (2:55–3:00)

**[Screen: Back to agents overview]**

SPEAK:
"AgentVault. Grant, audit, revoke.
Built for the Auth0 for AI Agents Hackathon.
Thank you."

---

## RECORDING TIPS

1. **Resolution**: Record at 1920×1080 or 1440×900
2. **Browser**: Use Chrome, full screen, no bookmarks bar visible
3. **Font size**: Zoom browser to 110% so text is readable
4. **Pace**: Speak slowly — slower than feels natural
5. **Mouse**: Move mouse deliberately to what you're talking about
6. **Edits**: Trim dead air between sections in CapCut / iMovie
7. **Upload**: YouTube (unlisted is fine), paste link in Devpost

## SCREEN RECORDING ORDER
1. localhost:3000 (landing page)
2. Click Sign In → Auth0 login → dashboard loads
3. Hover over agent cards, click Details on Research Agent
4. Finance Agent step-up flow (full modal interaction)
5. Revoke Email Agent token
6. Switch to Audit Log tab
7. End on dashboard overview
