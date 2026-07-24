'use client';
import { ArbOp } from '@/types';

interface Props { ops: ArbOp[]; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

export default function Arbitrage({ ops }: Props) {
  return (
    <div>
      {ops.map((a, i) => {
        const dp = (a.d * 100).toFixed(1);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, border: '1px solid var(--border)', borderRadius: 12, marginBottom: 10, background: 'var(--surface-raised)', transition: 'border-color 0.15s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-hover)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{a.a} ↔ {a.b}</div>
              <div style={{ fontSize: 13, color: 'var(--tertiary)', marginTop: 4 }}>{a.pa}¢ vs {a.pb}¢ · Liquidity {fmt(a.l)}</div>
            </div>
            <div style={{ fontSize: 18, fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: 'var(--pos)' }}>+{dp}%</div>
            <div style={{ textAlign: 'right', minWidth: 90 }}>
              <div style={{ fontSize: 15, fontWeight: 500 }}>+{fmt(a.pr)}</div>
              <div style={{ fontSize: 12, color: 'var(--tertiary)' }}>est. profit</div>
            </div>
            <button style={{ padding: '7px 16px', borderRadius: 8, border: '1px solid var(--border)', background: 'transparent', color: 'var(--secondary)', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>Execute</button>
          </div>
        );
      })}
    </div>
  );
}
