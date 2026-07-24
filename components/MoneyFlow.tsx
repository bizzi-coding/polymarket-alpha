'use client';
import { Flow } from '@/types';

interface Props { flows: Flow[]; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

export default function MoneyFlow({ flows }: Props) {
  const maxNet = Math.max(...flows.map(f => Math.abs(f.net)));
  return (
    <div>
      {flows.map((f, i) => {
        const pct = (Math.abs(f.net) / maxNet * 100).toFixed(1);
        const color = f.net >= 0 ? 'var(--pos)' : 'var(--neg)';
        const barColor = f.net >= 0 ? 'var(--pos)' : 'var(--neg)';
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{f.n}</div>
            <div style={{ flex: 1, maxWidth: 220, margin: '0 16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--tertiary)', marginBottom: 4 }}>
                <span>In {fmt(f.in)}</span><span>Out {fmt(f.out)}</span>
              </div>
              <div style={{ height: 7, background: 'var(--surface-muted)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 4, width: `${pct}%`, background: barColor, transition: 'width 0.8s ease' }} />
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums', minWidth: 100, textAlign: 'right', color }}>{f.net >= 0 ? '+' : ''}{fmt(f.net)}</div>
            <div style={{ fontSize: 12, color: 'var(--tertiary)', minWidth: 55, textAlign: 'right' }}>{((f.net / (f.in + f.out)) * 100).toFixed(1)}%</div>
          </div>
        );
      })}
    </div>
  );
}
