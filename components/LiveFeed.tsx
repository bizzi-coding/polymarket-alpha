'use client';
import { LiveTrade } from '@/types';

interface Props { trades: LiveTrade[]; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

export default function LiveFeed({ trades }: Props) {
  return (
    <div>
      {trades.map((t, i) => {
        const badgeBg = t.s === 'Buy' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)';
        const badgeColor = t.s === 'Buy' ? '#22c55e' : '#ef4444';
        const impactDot = t.im === 'high' ? <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--neg)', marginLeft: 6 }} /> : t.im === 'med' ? <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--warn)', marginLeft: 6 }} /> : null;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--quat)', minWidth: 48, fontVariantNumeric: 'tabular-nums' }}>{t.t}</div>
            <div style={{ fontSize: 11, padding: '3px 10px', borderRadius: 4, fontWeight: 500, minWidth: 40, textAlign: 'center', background: badgeBg, color: badgeColor }}>{t.s}</div>
            <div style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums', minWidth: 70 }}>{fmt(t.sz)}</div>
            <div style={{ fontSize: 14, color: 'var(--secondary)', flex: 1 }}>{t.m}{impactDot}</div>
            <div style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums', minWidth: 50, textAlign: 'right' }}>{t.p}</div>
          </div>
        );
      })}
    </div>
  );
}
