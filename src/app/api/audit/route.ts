import { getSession } from '@auth0/nextjs-auth0';
import { NextResponse } from 'next/server';

const AUDIT_LOG = [
  { id: 1, agentId: 'agent-research-01', agentName: 'Research Agent', action: 'read:web', detail: 'Fetched 12 URLs for LLM alignment research', status: 'allowed', ts: new Date(Date.now() - 4*60000).toISOString() },
  { id: 2, agentId: 'agent-email-02', agentName: 'Email Agent', action: 'send:email', detail: 'Sent to team@acme.com — "Q2 Update"', status: 'allowed', ts: new Date(Date.now() - 11*60000).toISOString() },
  { id: 3, agentId: 'agent-finance-04', agentName: 'Finance Agent', action: 'write:finance', detail: 'Attempted wire $4,200 → Vendor Corp LLC', status: 'step-up', ts: new Date(Date.now() - 2*60000).toISOString() },
  { id: 4, agentId: 'agent-calendar-03', agentName: 'Calendar Agent', action: 'write:calendar', detail: 'Created "Focus Block" 2–4pm tomorrow', status: 'allowed', ts: new Date(Date.now() - 2*3600000).toISOString() },
  { id: 5, agentId: 'agent-email-02', agentName: 'Email Agent', action: 'delete:email', detail: 'Tried to permanently delete inbox', status: 'denied', ts: new Date(Date.now() - 5*3600000).toISOString() },
  { id: 6, agentId: 'agent-research-01', agentName: 'Research Agent', action: 'read:docs', detail: 'Read 3 PDFs from Drive', status: 'allowed', ts: new Date(Date.now() - 6*3600000).toISOString() },
  { id: 7, agentId: 'agent-finance-04', agentName: 'Finance Agent', action: 'read:invoices', detail: 'Scanned 8 invoices for expense report', status: 'allowed', ts: new Date(Date.now() - 24*3600000).toISOString() },
  { id: 8, agentId: 'agent-email-02', agentName: 'Email Agent', action: 'send:email', detail: 'Sent to john@example.com — "Invoice"', status: 'allowed', ts: new Date(Date.now() - 26*3600000).toISOString() },
];

export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ logs: AUDIT_LOG });
}
