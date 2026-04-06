'use client';
import { CheckCircle, AlertTriangle, XCircle, Shield } from 'lucide-react';

function timeAgo(isoStr: string) {
  const diff = Date.now() - new Date(isoStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

const STATUS_ICON: Record<string, React.ReactNode> = {
  allowed: <CheckCircle size={12} color="var(--c-green)" />,
  denied: <XCircle size={12} color="var(--c-danger)" />,
  'step-up': <Shield size={12} color="var(--c-warn)" />,
};

const STATUS_COLOR: Record<string, string> = {
  allowed: 'var(--c-green)',
  denied: 'var(--c-danger)',
  'step-up': 'var(--c-warn)',
};

export default function AuditLog({ logs }: { logs: any[] }) {
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Table header */}
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr 120px 80px 80px', gap: 12, padding: '12px 20px', borderBottom: '1px solid var(--c-border)', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--c-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        <span>Agent</span>
        <span>Action / Detail</span>
        <span>Scope</span>
        <span>Status</span>
        <span>Time</span>
      </div>

      {/* Rows */}
      {logs.map((log, i) => (
        <div key={log.id} style={{
          display: 'grid',
          gridTemplateColumns: '140px 1fr 120px 80px 80px',
          gap: 12,
          padding: '11px 20px',
          borderBottom: i < logs.length - 1 ? '1px solid rgba(29,61,57,0.4)' : 'none',
          alignItems: 'center',
          animation: 'fadeIn 0.3s ease-out',
          background: log.status === 'denied' ? 'rgba(248,113,113,0.02)' : log.status === 'step-up' ? 'rgba(251,191,36,0.02)' : 'transparent'
        }}>
          <span style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.agentName}</span>
          <span style={{ fontSize: 12, color: 'var(--c-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.detail}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-teal)' }}>{log.action}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: STATUS_COLOR[log.status] }}>
            {STATUS_ICON[log.status]}
            {log.status}
          </div>
          <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--c-text-muted)' }}>{timeAgo(log.ts)}</span>
        </div>
      ))}

      {/* Legend */}
      <div style={{ padding: '12px 20px', borderTop: '1px solid var(--c-border)', display: 'flex', gap: 16, fontSize: 11 }}>
        {[
          { icon: <CheckCircle size={11} color="var(--c-green)" />, label: 'allowed — within granted scopes' },
          { icon: <Shield size={11} color="var(--c-warn)" />, label: 'step-up — required manual approval' },
          { icon: <XCircle size={11} color="var(--c-danger)" />, label: 'denied — out of scope, blocked by Token Vault' },
        ].map((l, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--c-text-muted)' }}>
            {l.icon} {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}
