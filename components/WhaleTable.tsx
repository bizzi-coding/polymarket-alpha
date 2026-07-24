'use client';
import { useState } from 'react';
import { Whale } from '@/types';
import { AlertIcon } from './Icons';

interface Props { whales: Whale[]; onSelect: (w: Whale) => void; }

function fmt(n: number) {
  return '$' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0));
}

function tagCls(t: string) {
  if (t === 'insider') return { bg: 'rgba(168,85,247,0.15)', color: '#a855f7' };
  if (t === 'whale') return { bg: 'rgba(59,130,246,0.12)', color: '#3b82f6' };
  if (t === 'mm') return { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' };
  return { bg: 'rgba(34,197,94,0.12)', color: '#22c55e' };
}

const filters = [
  { id: 'all', label: 'All wallets' },
  { id: 'insider', label: 'Insiders' },
  { id: 'whale', label: 'Whales' },
  { id: 'mm', label: 'Market Makers' },
  { id: 'new', label: 'New Money' },
];

export default function WhaleTable({ whales, onSelect }: Props) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState<{ col: string; asc: boolean }>({ col: 'rank', asc: true });

  let data = whales.filter(w => filter === 'all' || w.tags.includes(filter));
  data.sort((a: any, b: any) => {
    let av = a[sort.col], bv = b[sort.col];
    if (typeof av === 'string') { av = av.toLowerCase(); bv = (bv as string).toLowerCase(); }
    return sort.asc ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
  });

  const headers = [
    { key: 'rank', label: '#' },
    { key: 'name', label: 'Wallet' },
    { key: 'pos', label: 'Position' },
    { key: 'size', label: 'Size' },
    { key: 'pnl', label: 'P&L' },
    { key: 'wr', label: 'Win Rate' },
    { key: 'streak', label: 'Streak' },
    { key: 'tags', label: 'Tags' },
    { key: 'last', label: 'Last' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-raised)', marginBottom: 20, fontSize: 14 }}>
        <AlertIcon />
        <span><strong>3 new whales</strong> detected in the last hour. <strong>InsiderX</strong> just opened a $1.56M position on Fed rate cut.</span>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)',
            background: filter === f.id ? 'var(--primary)' : 'transparent',
            color: filter === f.id ? 'var(--bg)' : 'var(--tertiary)',
            fontSize: 13, cursor: 'pointer', fontWeight: 500
          }}>{f.label}</button>
        ))}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr>
              {headers.map(h => (
                <th key={h.key} onClick={() => h.key !== 'tags' && setSort({ col: h.key, asc: sort.col === h.key ? !sort.asc : false })}
                  style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--tertiary)', fontWeight: 500, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6, borderBottom: '1px solid var(--border)', cursor: h.key !== 'tags' ? 'pointer' : 'default', whiteSpace: 'nowrap', userSelect: 'none' }}>
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map(w => {
              const pc = w.pnl >= 0 ? 'var(--pos)' : 'var(--neg)';
              const sc = w.streak > 0 ? 'var(--pos)' : 'var(--neg)';
              return (
                <tr key={w.rank} onClick={() => onSelect(w)} style={{ cursor: 'pointer', transition: 'background 0.1s' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-muted)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                  <td style={{ padding: '14px', color: 'var(--quat)', fontWeight: 500 }}>#{w.rank}</td>
                  <td style={{ padding: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, color: 'var(--secondary)', border: '1px solid var(--border)' }}>{w.av}</div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{w.name}</div>
                        <div style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--tertiary)' }}>{w.addr}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px' }}>
                    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 6, fontWeight: 500, background: w.side === 'yes' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)', color: w.side === 'yes' ? '#22c55e' : '#ef4444' }}>{w.side.toUpperCase()}</span>
                    <span style={{ fontSize: 13, color: 'var(--secondary)', marginLeft: 6 }}>{w.pos.replace(w.side + ' — ', '')}</span>
                  </td>
                  <td style={{ padding: '14px', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{fmt(w.size)}</td>
                  <td style={{ padding: '14px', fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: pc }}>
                    <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: pc, marginRight: 6 }} />
                    {w.pnl >= 0 ? '+' : ''}{fmt(w.pnl)}
                  </td>
                  <td style={{ padding: '14px', fontWeight: 500 }}>{w.wr}%</td>
                  <td style={{ padding: '14px', fontWeight: 500, color: sc }}>{w.streak > 0 ? '+' : ''}{w.streak}</td>
                  <td style={{ padding: '14px' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {w.tags.map(t => {
                        const c = tagCls(t);
                        return <span key={t} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 500, background: c.bg, color: c.color }}>{t.toUpperCase()}</span>;
                      })}
                    </div>
                  </td>
                  <td style={{ padding: '14px', fontSize: 13, color: 'var(--tertiary)' }}>{w.last}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
