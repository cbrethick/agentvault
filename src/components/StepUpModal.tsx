'use client';
import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, X, Lock, Eye } from 'lucide-react';

export default function StepUpModal({ agent, onDecide }: { agent: any; onDecide: (approved: boolean) => void }) {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [pin, setPin] = useState('');

  const handleVerify = () => {
    if (pin.length < 4) return;
    setVerifying(true);
    // Simulate Auth0 step-up auth round-trip
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 1200);
  };

  return (
    <div className="modal-overlay">
      <div style={{
        background: 'var(--c-surface)',
        border: '1px solid rgba(251,191,36,0.3)',
        borderRadius: 16,
        width: '100%',
        maxWidth: 460,
        margin: '0 20px',
        overflow: 'hidden',
        animation: 'slideUp 0.3s ease-out',
        boxShadow: '0 0 40px rgba(251,191,36,0.08)'
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangle size={16} color="var(--c-warn)" />
          </div>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 500, marginBottom: 2 }}>Step-up Authorization Required</h2>
            <p style={{ fontSize: 12, color: 'var(--c-text-muted)' }}>High-risk action detected — your approval is needed</p>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>
          {/* What the agent wants to do */}
          <div style={{ background: 'rgba(251,191,36,0.04)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 10, padding: '14px 16px', marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 20, marginTop: 2 }}>{agent.icon}</div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{agent.name}</p>
                <p style={{ fontSize: 13, color: 'var(--c-text-muted)' }}>is requesting permission to:</p>
                <p style={{ fontSize: 14, color: 'var(--c-warn)', fontWeight: 500, marginTop: 6 }}>
                  {agent.pendingAction?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Auth0 Token Vault explanation */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, padding: '10px 14px', background: 'rgba(20,184,166,0.04)', border: '1px solid rgba(20,184,166,0.1)', borderRadius: 8 }}>
            <Lock size={13} color="var(--c-teal)" style={{ marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: 12, color: 'var(--c-text-muted)', lineHeight: 1.6 }}>
              Auth0 Token Vault will issue a <strong style={{ color: 'var(--c-teal)' }}>short-lived elevated token (5 min TTL)</strong> scoped only to this action. Your approval is logged and audited.
            </p>
          </div>

          {/* Step-up verify OR post-verify */}
          {!verified ? (
            <div>
              <p style={{ fontSize: 12, color: 'var(--c-text-muted)', marginBottom: 10, fontFamily: 'var(--font-mono)' }}>Enter your PIN to verify identity (Auth0 step-up)</p>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <input
                  type="password"
                  maxLength={6}
                  value={pin}
                  onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={e => e.key === 'Enter' && handleVerify()}
                  placeholder="••••"
                  style={{
                    flex: 1, background: 'var(--c-surface2)', border: '1px solid var(--c-border)',
                    borderRadius: 8, padding: '10px 14px', color: 'var(--c-text)', fontSize: 16,
                    fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', outline: 'none'
                  }}
                />
                <button onClick={handleVerify} disabled={pin.length < 4 || verifying} className="btn-primary" style={{ padding: '10px 18px', fontSize: 13, opacity: pin.length < 4 ? 0.5 : 1 }}>
                  {verifying ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 12, height: 12, border: '2px solid rgba(4,47,46,0.3)', borderTop: '2px solid #042f2e', borderRadius: '50%', animation: 'spin 0.6s linear infinite', display: 'inline-block' }} />
                      Verifying
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Eye size={13} /> Verify</span>
                  )}
                </button>
              </div>
              <p style={{ fontSize: 11, color: 'var(--c-text-muted)', textAlign: 'center' }}>Demo: enter any 4+ digit PIN</p>
            </div>
          ) : (
            <div style={{ textAlign: 'center', marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px 14px', background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: 8, marginBottom: 16 }}>
                <CheckCircle size={14} color="var(--c-green)" />
                <span style={{ fontSize: 13, color: 'var(--c-green)' }}>Identity verified via Auth0 step-up authentication</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--c-border)', display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button onClick={() => onDecide(false)} className="btn-danger" style={{ padding: '9px 18px' }}>
            <X size={13} /> Deny action
          </button>
          <button onClick={() => onDecide(true)} disabled={!verified} className="btn-primary"
            style={{ padding: '9px 18px', opacity: !verified ? 0.4 : 1, cursor: !verified ? 'not-allowed' : 'pointer' }}>
            <Shield size={13} /> Approve & issue token
          </button>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
