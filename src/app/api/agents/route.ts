import { getSession } from '@auth0/nextjs-auth0';
import { NextResponse } from 'next/server';

// In production this comes from your DB. We use a rich mock for demo.
const AGENTS = [
  {
    id: 'agent-research-01',
    name: 'Research Agent',
    description: 'Searches the web, reads documents, and synthesizes information.',
    icon: '🔍',
    status: 'active',
    scopes: ['read:web', 'read:docs', 'read:calendar'],
    lastAction: 'Summarized 3 research papers on LLM alignment',
    lastActionTime: new Date(Date.now() - 4 * 60000).toISOString(),
    actionsToday: 47,
    riskLevel: 'low',
    tokenExpiry: new Date(Date.now() + 3600000).toISOString(),
  },
  {
    id: 'agent-email-02',
    name: 'Email Agent',
    description: 'Drafts, sends, and manages emails on your behalf.',
    icon: '✉️',
    status: 'active',
    scopes: ['read:email', 'send:email', 'read:contacts'],
    lastAction: 'Sent follow-up to team@acme.com',
    lastActionTime: new Date(Date.now() - 11 * 60000).toISOString(),
    actionsToday: 12,
    riskLevel: 'medium',
    tokenExpiry: new Date(Date.now() + 1800000).toISOString(),
  },
  {
    id: 'agent-calendar-03',
    name: 'Calendar Agent',
    description: 'Books meetings, manages your schedule, sends invites.',
    icon: '📅',
    status: 'idle',
    scopes: ['read:calendar', 'write:calendar', 'read:contacts'],
    lastAction: 'Blocked focus time 2–4pm tomorrow',
    lastActionTime: new Date(Date.now() - 2 * 3600000).toISOString(),
    actionsToday: 5,
    riskLevel: 'low',
    tokenExpiry: new Date(Date.now() + 7200000).toISOString(),
  },
  {
    id: 'agent-finance-04',
    name: 'Finance Agent',
    description: 'Reads invoices, tracks expenses, initiates payments.',
    icon: '💳',
    status: 'step-up-required',
    scopes: ['read:finance', 'read:invoices'],
    lastAction: 'Attempted to initiate $4,200 wire transfer',
    lastActionTime: new Date(Date.now() - 2 * 60000).toISOString(),
    actionsToday: 3,
    riskLevel: 'high',
    tokenExpiry: null,
    pendingAction: {
      type: 'payment',
      description: 'Wire transfer $4,200 → Vendor Corp LLC',
      requiresStepUp: true,
    }
  },
];

export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ agents: AGENTS, user: session.user });
}
