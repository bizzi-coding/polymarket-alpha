'use client';

interface HeroProps { visible: boolean; }

export default function Hero({ visible }: HeroProps) {
  if (!visible) return null;
  return (
    <div style={{ padding: '48px 24px 32px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
      <h1 style={{ fontSize: 36, fontWeight: 500, marginBottom: 8, lineHeight: 1.15 }}>See what the smart money sees</h1>
      <p style={{ fontSize: 16, color: 'var(--tertiary)', maxWidth: 520, margin: '0 auto 24px', lineHeight: 1.5 }}>
        Real-time whale tracking, insider signals, and arbitrage opportunities across Polymarket prediction markets.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 32 }}>
        {[{ v: '$142M', l: '24h Volume' }, { v: '2,847', l: 'Active Markets' }, { v: '47', l: 'Tracked Whales' }, { v: '12', l: 'Insider Signals' }].map(s => (
          <div key={s.l} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
            <div style={{ fontSize: 13, color: 'var(--tertiary)', marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
