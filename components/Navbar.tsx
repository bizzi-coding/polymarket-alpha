'use client';
import { ChartIcon, RefreshIcon, BellIcon } from './Icons';

interface NavbarProps { active: string; onNav: (id: string) => void; onRefresh: () => void; }

const links = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'whales', label: 'Whales' },
  { id: 'live', label: 'Live Feed' },
  { id: 'flow', label: 'Money Flow' },
  { id: 'scanner', label: 'Scanner' },
  { id: 'arb', label: 'Arbitrage' },
];

export default function Navbar({ active, onNav, onRefresh }: NavbarProps) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 500 }}>
        <ChartIcon s={24} /> Alpha Terminal
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {links.map(l => (
          <button key={l.id} onClick={() => onNav(l.id)} style={{
            padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
            color: active === l.id ? 'var(--primary)' : 'var(--tertiary)',
            background: active === l.id ? 'var(--surface-muted)' : 'transparent',
            border: 'none', cursor: 'pointer', transition: 'all 0.15s'
          }}>{l.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={onRefresh} style={btnStyle}><RefreshIcon /> Refresh</button>
        <button style={btnStyle}><BellIcon /> <span style={{ position: 'relative' }}><span style={{ position: 'absolute', top: -5, right: -5, width: 7, height: 7, background: 'var(--neg)', borderRadius: '50%' }} /></span></button>
        <button style={{ ...btnStyle, background: 'var(--primary)', color: 'var(--bg)', borderColor: 'var(--primary)' }}>Connect Wallet</button>
      </div>
    </nav>
  );
}

const btnStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
  borderRadius: 8, border: '1px solid var(--border)', background: 'transparent',
  color: 'var(--secondary)', fontSize: 13, cursor: 'pointer', fontWeight: 500
};
