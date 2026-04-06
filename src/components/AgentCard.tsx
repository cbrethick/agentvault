'use client';
import { useState } from 'react';
import { Shield, AlertTriangle, Clock, Zap, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

function timeAgo(isoStr: string) {
  const diff = Date.now() - new Date(isoStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function tokenCountdown(isoStr: string | null) {
  if (!isoStr) return null;
  const diff = new Date(isoStr).getTime() - Date.now();
  if (diff <= 0) return 'expired';
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}m`;
  return `${Math.floor(m / 60)}h ${m % 60}m`;
}

const RISK_COLOR = { low: 'var(--c-green)', medium: 'var(--c-warn)', high: 'var(--c-danger)' };
const STATUS_LABEL: Record<string, string> = { active: 'active', idle: 'idle', 'step-up-required': 'needs approval', revoked: 'revoked' };
const STATUS_CLASS: Record<string, string> = { active: 'badge-active', idle: 'badge-idle', 'step-up-required': 'badge-warn', revoked: 'badge-danger' };

export default function AgentCard({ agent, onRevoke, onStepUp }: { agent: any; onRevoke: (id: string, name: string) => void; onStepUp: () => void; }) {
  const [expanded, setExpanded] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const ttl = tokenCountdown(agent.tokenExpiry);

  return (
    <div className="card card-hover animate-slide-up" style={{ padding: 0, overflow: 'hidden', opacity: agent.status === 'revoked' ? 0.5 : 1 }}>
      {/* Risk bar */}
      <div style={{ height: 2, background: RISK_COLOR[agent.riskLevel as keyof typeof RISK_COLOR] || 'var(--c-border)', opacity: 0.6 }} />

      <div style={{ padding: '20px 22px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 22, width: 40, height: 40, background: 'var(--c-surface2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--c-border)' }}>
              {agent.icon}
            </div>
            <div>
              <h3 style={{ fontWeight: 500, fontSize: 15, marginBottom: 3 }}>{agent.name}</h3>
              <p style={{ color: 'var(--c-text-muted)', fontSize: 12 }}>{agent.description}</p>
            </div>
          </div>
          <span className={`badge ${STATUS_CLASS[agent.status] || 'badge-idle'}`}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
            {STATUS_LABEL[agent.status] || agent.status}
          </span>
        </div>

        {/* Step-up alert */}
        {agent.status === 'step-up-required' && agent.pendingAction && (
          <div style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 8, padding: '10px 14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={13} color="var(--c-warn)" />
              <span style={{ fontSize: 12, color: 'var(--c-warn)' }}>{agent.pendingAction.description}</span>
            </div>
            <button onClick={onStepUp} className="btn-primary" style={{ padding: '5px 12px', fontSize: 11, whiteSpace: 'nowrap' }}>
              Review
            </button>
          </div>
        )}

        {/* Last action */}
        <div style={{ background: 'var(--c-surface2)', borderRadius: 8, padding: '8px 12px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={11} color="var(--c-text-muted)" />
          <span style={{ fontSize: 12, color: 'var(--c-text-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{agent.lastAction}</span>
          <span style={{ fontSize: 11, color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>{timeAgo(agent.lastActionTime)}</span>
        </div>

        {/* Scopes */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {agent.scopes.map((s: string) => (
            <span key={s} className="scope-pill">{s}</span>
          ))}
        </div>

        {/* Meta row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--c-text-muted)', marginBottom: 16 }}>
          <span><span style={{ color: 'var(--c-text)' }}>{agent.actionsToday}</span> actions today</span>
          {ttl && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={10} />
              token expires in <span style={{ color: 'var(--c-text)' }}>{ttl}</span>
            </span>
          )}
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Shield size={10} />
            risk: <span style={{ color: RISK_COLOR[agent.riskLevel as keyof typeof RISK_COLOR] }}>{agent.riskLevel}</span>
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          {!confirming ? (
            <>
              <button onClick={() => setExpanded(e => !e)} className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>
                {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />} Details
              </button>
              {agent.status !== 'revoked' && (
                <button onClick={() => setConfirming(true)} className="btn-danger" style={{ padding: '6px 12px', fontSize: 12 }}>
                  <Trash2 size={12} /> Revoke token
                </button>
              )}
            </>
          ) : (
            <>
              <span style={{ fontSize: 12, color: 'var(--c-text-muted)', alignSelf: 'center' }}>Really revoke?</span>
              <button onClick={() => setConfirming(false)} className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>Cancel</button>
              <button onClick={() => { onRevoke(agent.id, agent.name); setConfirming(false); }} className="btn-danger" style={{ padding: '6px 12px', fontSize: 12 }}>
                Yes, revoke
              </button>
            </>
          )}
        </div>

        {/* Expanded */}
        {expanded && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--c-border)', animation: 'fadeIn 0.2s ease-out' }}>
            <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--c-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Token Vault details</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
              <div style={{ background: 'var(--c-surface2)', borderRadius: 6, padding: '8px 10px' }}>
                <p style={{ color: 'var(--c-text-muted)', fontSize: 10, marginBottom: 2, fontFamily: 'var(--font-mono)' }}>AGENT ID</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{agent.id}</p>
              </div>
              <div style={{ background: 'var(--c-surface2)', borderRadius: 6, padding: '8px 10px' }}>
                <p style={{ color: 'var(--c-text-muted)', fontSize: 10, marginBottom: 2, fontFamily: 'var(--font-mono)' }}>TOKEN EXPIRY</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{agent.tokenExpiry ? new Date(agent.tokenExpiry).toLocaleTimeString() : 'N/A'}</p>
              </div>
              <div style={{ background: 'var(--c-surface2)', borderRadius: 6, padding: '8px 10px', gridColumn: '1/-1' }}>
                <p style={{ color: 'var(--c-text-muted)', fontSize: 10, marginBottom: 4, fontFamily: 'var(--font-mono)' }}>GRANTED SCOPES</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {agent.scopes.map((s: string) => (
                    <span key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '2px 8px', background: 'rgba(20,184,166,0.05)', border: '1px solid rgba(20,184,166,0.1)', borderRadius: 4, color: 'var(--c-teal)' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
