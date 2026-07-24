'use client';
import { CloseIcon } from './Icons';
import Sparkline from './Sparkline';
import { Whale } from '@/types';

interface ModalProps { whale: Whale | null; onClose: () => void; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

function tagCls(t: string) {
  if (t === 'insider') return { bg: 'rgba(168,85,247,0.15)', color: '#a855f7' };
  if (t === 'whale') return { bg: 'rgba(59,130,246,0.12)', color: '#3b82f6' };
  if (t === 'mm') return { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' };
  return { bg: 'rgba(34,197,94,0.12)', color: '#22c55e' };
}

export default function Modal({ whale, onClose }: ModalProps) {
  if (!whale) return null;
  const pc = whale.pnl >= 0 ? 'var(--pos)' : 'var(--neg)';
  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, backdropFilter: 'blur(4px)'
    }}>
      <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 16, padding: 28, maxWidth: 480, width: '90%', maxHeight: '80vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 500 }}>{whale.name}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--tertiary)', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}><CloseIcon /></button>
        </div>
        <ModalRow label="Address" value={whale.addr} mono />
        <ModalRow label="Position" value={whale.pos} />
        <ModalRow label="Size" value={fmt(whale.size)} />
        <ModalRow label="P&L" value={`${whale.pnl >= 0 ? '+' : ''}${fmt(whale.pnl)}`} color={pc} />
        <ModalRow label="Win Rate" value={`${whale.wr}%`} />
        <ModalRow label="Streak" value={`${whale.streak > 0 ? '+' : ''}${whale.streak}`} color={pc} />
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
          <span style={{ color: 'var(--tertiary)' }}>Tags</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {whale.tags.map(t => {
              const c = tagCls(t);
              return <span key={t} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 500, background: c.bg, color: c.color }}>{t.toUpperCase()}</span>;
            })}
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--tertiary)', marginBottom: 8 }}>P&L History (7 days)</div>
          <Sparkline data={whale.hist} color={whale.pnl >= 0 ? 'var(--pos)' : 'var(--neg)'} />
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--tertiary)', marginBottom: 8 }}>Recent Trades</div>
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead><tr style={{ fontSize: 11, color: 'var(--tertiary)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Time</th><th style={{ textAlign: 'left', padding: '8px 10px' }}>Side</th><th style={{ textAlign: 'left', padding: '8px 10px' }}>Size</th><th style={{ textAlign: 'left', padding: '8px 10px' }}>Price</th>
            </tr></thead>
            <tbody>
              {[{ t: '2m ago', s: 'Buy', sz: whale.size * 0.12, p: '0.61' }, { t: '1h ago', s: 'Buy', sz: whale.size * 0.08, p: '0.59' }, { t: '3h ago', s: 'Sell', sz: whale.size * 0.05, p: '0.63' }, { t: '5h ago', s: 'Buy', sz: whale.size * 0.15, p: '0.57' }].map((tr, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px' }}>{tr.t}</td>
                  <td style={{ padding: '8px 10px', color: tr.s === 'Buy' ? 'var(--pos)' : 'var(--neg)' }}>{tr.s}</td>
                  <td style={{ padding: '8px 10px' }}>{fmt(tr.sz)}</td>
                  <td style={{ padding: '8px 10px' }}>{tr.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ModalRow({ label, value, mono, color }: { label: string; value: string; mono?: boolean; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
      <span style={{ color: 'var(--tertiary)' }}>{label}</span>
      <span style={{ fontWeight: 500, fontFamily: mono ? 'monospace' : 'inherit', color: color || 'inherit' }}>{value}</span>
    </div>
  );
}
