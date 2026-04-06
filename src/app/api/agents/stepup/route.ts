import { getSession } from '@auth0/nextjs-auth0';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { agentId, action, approved } = await req.json();

  // In production: use Auth0 step-up auth flow
  // 1. Verify user completed MFA challenge
  // 2. Issue elevated token scoped to this specific action only
  // 3. Token Vault stores the elevated credential with short TTL

  const result = {
    agentId,
    action,
    approved,
    decidedBy: session.user.email,
    decidedAt: new Date().toISOString(),
    elevatedToken: approved ? `tok_elevated_${Math.random().toString(36).slice(2, 10)}` : null,
    tokenTtl: approved ? 300 : null, // 5 minute elevated token
  };

  console.log(`[AgentVault] Step-up ${approved ? 'APPROVED' : 'DENIED'} for agent ${agentId}`, result);

  return NextResponse.json({ success: true, ...result });
}
