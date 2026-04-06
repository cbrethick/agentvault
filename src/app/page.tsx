'use client';
import Link from 'next/link';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Shield, Key, Eye, Zap, Lock, CheckCircle } from 'lucide-react';

export default function Home() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/dashboard');
  }, [user, router]);

  return (
    <main className="min-h-screen grid-bg flex flex-col">
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid var(--c-border)', background: 'rgba(5,15,14,0.8)', backdropFilter: 'blur(12px)' }} className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div style={{ background: 'var(--c-teal)', width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={14} color="#042f2e" strokeWidth={2.5} />
          </div>
          <span style={{ fontWeight: 600, fontSize: 16, color: 'var(--c-text)', letterSpacing: '-0.01em' }}>AgentVault</span>
        </div>
        <a href="/api/auth/login" className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>
          Sign in with Auth0
        </a>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center" style={{ maxWidth: 760, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 999, background: 'rgba(20,184,166,0.08)', border: '1px solid rgba(20,184,166,0.2)', marginBottom: 32, fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--c-teal)' }}>
          <Shield size={11} /> Powered by Auth0 Token Vault
        </div>

        <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--c-text)', marginBottom: 20 }}>
          Your AI agents,<br />
          <span style={{ color: 'var(--c-teal)' }}>authorized to act.</span>
        </h1>

        <p style={{ fontSize: 18, color: 'var(--c-text-muted)', lineHeight: 1.7, maxWidth: 520, marginBottom: 40 }}>
          AgentVault gives you fine-grained control over every AI agent's permissions. Grant scopes, audit actions, and require step-up auth for high-stakes operations — all secured by Auth0.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="/api/auth/login" className="btn-primary" style={{ fontSize: 15, padding: '12px 28px' }}>
            <Key size={16} /> Get started free
          </a>
          <a href="https://github.com" target="_blank" className="btn-ghost" style={{ fontSize: 15, padding: '12px 28px' }}>
            View on GitHub
          </a>
        </div>
      </section>

      {/* Features */}
      <section style={{ borderTop: '1px solid var(--c-border)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {[
            { icon: <Key size={20} />, title: 'Token Vault', desc: 'Agent credentials stored in Auth0 Token Vault — never exposed in memory or logs. Tokens scoped per agent per action.' },
            { icon: <Shield size={20} />, title: 'Step-up auth', desc: 'High-risk actions like payments or deletions trigger MFA re-verification before the agent can proceed.' },
            { icon: <Eye size={20} />, title: 'Full audit log', desc: 'Every agent action is logged with timestamp, scope used, and outcome. One-click revoke any token instantly.' },
            { icon: <Zap size={20} />, title: 'Real-time control', desc: 'See live agent activity and toggle scopes on the fly. Revoke access without touching code.' },
          ].map((f, i) => (
            <div key={i} className="card card-hover" style={{ padding: 24 }}>
              <div style={{ color: 'var(--c-teal)', marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 500, marginBottom: 8, fontSize: 15 }}>{f.title}</h3>
              <p style={{ color: 'var(--c-text-muted)', fontSize: 13, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--c-border)', padding: '20px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: 12, color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)' }}>
          Built for the Auth0 for AI Agents Hackathon · Powered by Auth0 Token Vault
        </p>
      </footer>
    </main>
  );
}
