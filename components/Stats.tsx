'use client';

interface Stat { label: string; value: string; sub: string; subColor: 'pos' | 'neg' | 'neutral'; }

export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
      {stats.map((s, i) => (
        <div key={i} style={{ padding: 18, border: '1px solid var(--border)', borderRadius: 12, background: 'var(--surface-raised)' }}>
          <div style={{ fontSize: 12, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>{s.label}</div>
          <div style={{ fontSize: 30, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{s.value}</div>
          <div style={{ fontSize: 13, marginTop: 6, color: s.subColor === 'pos' ? 'var(--pos)' : s.subColor === 'neg' ? 'var(--neg)' : 'var(--tertiary)' }}>{s.sub}</div>
        </div>
      ))}
    </div>
  );
}
