import { getSession } from '@auth0/nextjs-auth0';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { agentId } = await req.json();
  
  // In production: call Auth0 Management API to revoke the token from Token Vault
  // const mgmtToken = await getMgmtToken();
  // await fetch(`https://${domain}/api/v2/device-credentials`, {
  //   method: 'DELETE', headers: { Authorization: `Bearer ${mgmtToken}` },
  //   body: JSON.stringify({ device_id: agentId, user_id: session.user.sub })
  // });

  // For demo: simulate Token Vault revocation
  console.log(`[AgentVault] Token revoked for agent ${agentId} by ${session.user.email}`);

  return NextResponse.json({ 
    success: true, 
    message: `Token revoked for agent ${agentId}`,
    revokedAt: new Date().toISOString(),
    revokedBy: session.user.email
  });
}
