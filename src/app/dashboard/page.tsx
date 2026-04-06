'use client';
import { useState, useEffect, useCallback } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/navigation';
import { Shield, Lock, LogOut, Activity, Key, AlertTriangle, CheckCircle, Clock, RefreshCw, X, Eye } from 'lucide-react';
import AgentCard from '@/components/AgentCard';
import AuditLog from '@/components/AuditLog';
import StepUpModal from '@/components/StepUpModal';

export default function Dashboard() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const [agents, setAgents] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [tab, setTab] = useState<'agents' | 'audit'>('agents');
  const [stepUpAgent, setStepUpAgent] = useState<any>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null);
  const [loading, setLoading] = useState(true);

  const showToast = (msg: string, type: 'ok' | 'err' = 'ok') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchData = useCallback(async () => {
    const [aRes, lRes] = await Promise.all([
      fetch('/api/agents'),
      fetch('/api/audit')
    ]);
    const aData = await aRes.json();
    const lData = await lRes.json();
    setAgents(aData.agents || []);
    setLogs(lData.logs || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading && !user) router.push('/');
    if (user) fetchData();
  }, [user, isLoading, fetchData, router]);

  useEffect(() => {
    // Check if any agent needs step-up
    const needsStepUp = agents.find(a => a.status === 'step-up-required' && !a._dismissed);
    if (needsStepUp && !stepUpAgent) setStepUpAgent(needsStepUp);
  }, [agents]);

  const handleRevoke = async (agentId: string, agentName: string) => {
    const res = await fetch('/api/agents/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId })
    });
    if (res.ok) {
      setAgents(prev => prev.map(a => a.id === agentId ? { ...a, status: 'revoked', tokenExpiry: null } : a));
      showToast(`Token revoked for ${agentName}`);
    } else {
      showToast('Failed to revoke token', 'err');
    }
  };

  const handleStepUp = async (approved: boolean) => {
    if (!stepUpAgent) return;
    const res = await fetch('/api/agents/stepup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId: stepUpAgent.id, action: stepUpAgent.pendingAction, approved })
    });
    if (res.ok) {
      setAgents(prev => prev.map(a => a.id === stepUpAgent.id
        ? { ...a, status: approved ? 'active' : 'idle', _dismissed: true }
        : a
      ));
      showToast(approved ? `Action approved for ${stepUpAgent.name}` : `Action denied for ${stepUpAgent.name}`, approved ? 'ok' : 'err');
    }
    setStepUpAgent(null);
  };

  if (isLoading || loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--c-bg)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, border: '2px solid var(--c-border)', borderTop: '2px solid var(--c-teal)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--c-text-muted)', fontSize: 13, fontFamily: 'var(--font-mono)' }}>Loading AgentVault...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const activeCount = agents.filter(a => a.status === 'active').length;
  const stepUpCount = agents.filter(a => a.status === 'step-up-required').length;
  const totalActions = agents.reduce((s, a) => s + a.actionsToday, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--c-bg)' }} className="grid-bg">
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, right: 20, zIndex: 100,
          background: toast.type === 'ok' ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)',
          border: `1px solid ${toast.type === 'ok' ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.3)'}`,
          color: toast.type === 'ok' ? 'var(--c-green)' : 'var(--c-danger)',
          padding: '10px 16px', borderRadius: 8, fontSize: 13,
          display: 'flex', alignItems: 'center', gap: 8,
          animation: 'slideUp 0.3s ease-out'
        }}>
          {toast.type === 'ok' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
          {toast.msg}
        </div>
      )}

      {/* Step-up modal */}
      {stepUpAgent && <StepUpModal agent={stepUpAgent} onDecide={handleStepUp} />}

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid var(--c-border)', background: 'rgba(5,15,14,0.9)', backdropFilter: 'blur(12px)', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: 'var(--c-teal)', width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={14} color="#042f2e" strokeWidth={2.5} />
          </div>
          <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em' }}>AgentVault</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {stepUpCount > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 6, color: 'var(--c-warn)', fontSize: 12 }}>
              <AlertTriangle size={12} /> {stepUpCount} approval needed
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {user?.picture && <img src={user.picture} alt="" style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--c-border)' }} />}
            <span style={{ fontSize: 13, color: 'var(--c-text-muted)' }}>{user?.name?.split(' ')[0]}</span>
          </div>
          <a href="/api/auth/logout" className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>
            <LogOut size={13} /> Logout
          </a>
        </div>
      </nav>

      {/* Main */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 6 }}>Agent Control Center</h1>
          <p style={{ color: 'var(--c-text-muted)', fontSize: 14 }}>Manage permissions, monitor activity, and authorize high-stakes actions for your AI agents.</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Active agents', value: activeCount, icon: <Activity size={16} />, color: 'var(--c-green)' },
            { label: 'Actions today', value: totalActions, icon: <Key size={16} />, color: 'var(--c-teal)' },
            { label: 'Awaiting approval', value: stepUpCount, icon: <Shield size={16} />, color: stepUpCount > 0 ? 'var(--c-warn)' : 'var(--c-text-muted)' },
            { label: 'Denied actions', value: logs.filter(l => l.status === 'denied').length, icon: <AlertTriangle size={16} />, color: 'var(--c-danger)' },
          ].map((s, i) => (
            <div key={i} className="card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ color: 'var(--c-text-muted)', fontSize: 11, fontFamily: 'var(--font-mono)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                  <p style={{ fontSize: 28, fontWeight: 600, color: s.color }}>{s.value}</p>
                </div>
                <div style={{ color: s.color, opacity: 0.7 }}>{s.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--c-border)', paddingBottom: 0 }}>
          {(['agents', 'audit'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '8px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none',
              background: 'transparent', color: tab === t ? 'var(--c-teal)' : 'var(--c-text-muted)',
              borderBottom: `2px solid ${tab === t ? 'var(--c-teal)' : 'transparent'}`,
              textTransform: 'capitalize', transition: 'color 0.15s', marginBottom: -1
            }}>
              {t === 'agents' ? '🤖 Agents' : '📋 Audit Log'}
            </button>
          ))}
          <button onClick={fetchData} className="btn-ghost" style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: 12 }}>
            <RefreshCw size={12} /> Refresh
          </button>
        </div>

        {/* Content */}
        {tab === 'agents' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(440px, 1fr))', gap: 16 }}>
            {agents.map(agent => (
              <AgentCard key={agent.id} agent={agent} onRevoke={handleRevoke} onStepUp={() => setStepUpAgent(agent)} />
            ))}
          </div>
        )}
        {tab === 'audit' && <AuditLog logs={logs} />}
      </main>
    </div>
  );
}
