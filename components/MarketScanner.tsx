'use client';
import { Market } from '@/types';
import Sparkline from './Sparkline';

interface Props { markets: Market[]; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

export default function MarketScanner({ markets }: Props) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
      {markets.map((m, i) => {
        const cc = m.ch >= 0 ? 'var(--pos)' : 'var(--neg)';
        return (
          <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 18, background: 'var(--surface-raised)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.35 }}>{m.q}</div>
              <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 6, fontWeight: 500, background: m.ch >= 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)', color: m.ch >= 0 ? '#22c55e' : '#ef4444' }}>{m.ch >= 0 ? '+' : ''}{(m.ch * 100).toFixed(1)}%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 36, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{(m.pr * 100).toFixed(0)}¢</span>
              <span style={{ fontSize: 13, color: 'var(--tertiary)' }}>probability</span>
            </div>
            <Sparkline data={m.spk} color={cc} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              <Metric label="Volume" value={fmt(m.vol)} />
              <Metric label="Liquidity" value={fmt(m.liq)} />
              <Metric label="Spread" value={`${(m.sp * 100).toFixed(1)}¢`} />
              <Metric label="24h" value={`${m.ch >= 0 ? '+' : ''}${(m.ch * 100).toFixed(1)}¢`} valueColor={cc} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Metric({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
      <span style={{ fontSize: 13, color: 'var(--tertiary)' }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: valueColor || 'inherit' }}>{value}</span>
    </div>
  );
}
