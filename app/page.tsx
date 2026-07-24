'use client';
import { useState, useEffect, useCallback } from 'react';
import { Whale, LiveTrade, Flow, Market, ArbOp } from '@/types';
import { getMarkets, getTrades, getWhales, getFlow, getArb } from '@/lib/api';
import { mockWhales, mockLive, mockFlow, mockScanner, mockArb } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import WhaleTable from '@/components/WhaleTable';
import LiveFeed from '@/components/LiveFeed';
import MoneyFlow from '@/components/MoneyFlow';
import MarketScanner from '@/components/MarketScanner';
import Arbitrage from '@/components/Arbitrage';
import Modal from '@/components/Modal';
import { GridIcon, WhaleIcon, ZapIcon, FlowIcon, ScanIcon, ArbIcon } from '@/components/Icons';

type Section = 'dashboard' | 'whales' | 'live' | 'flow' | 'scanner' | 'arb';

export default function Home() {
  const [active, setActive] = useState<Section>('dashboard');
  const [whales, setWhales] = useState<Whale[]>(mockWhales);
  const [live, setLive] = useState<LiveTrade[]>(mockLive);
  const [flow, setFlow] = useState<Flow[]>(mockFlow);
  const [scanner, setScanner] = useState<Market[]>(mockScanner);
  const [arb, setArb] = useState<ArbOp[]>(mockArb);
  const [modalWhale, setModalWhale] = useState<Whale | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    const [w, l, f, s, a] = await Promise.all([
      getWhales(),
      getTrades(),
      getFlow(),
      getMarkets(12),
      getArb(),
    ]);
    setWhales(w as Whale[]);
    setLive(l as LiveTrade[]);
    setFlow(f as Flow[]);
    setScanner(s as Market[]);
    setArb(a as ArbOp[]);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const dashWhales = whales.slice(0, 5);
  const dashLive = live.slice(0, 8);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar active={active} onNav={(id) => setActive(id as Section)} onRefresh={refresh} />
      <Hero visible={active === 'dashboard'} />
      <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto' }}>
        {loading && <div style={{ textAlign: 'center', padding: 20, color: 'var(--tertiary)' }}>Loading market data...</div>}

        {active === 'dashboard' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<GridIcon />} title="Dashboard Overview" />
            <Stats stats={[
              { label: 'Total whale volume', value: '$14.2M', sub: '+18.4% vs yesterday', subColor: 'pos' },
              { label: 'Avg whale P&L', value: '+$89K', sub: '+12.3% this week', subColor: 'pos' },
              { label: 'Buy pressure', value: '62%', sub: 'Bullish sentiment', subColor: 'pos' },
              { label: 'Active arb ops', value: '5', sub: '+$23K est. profit', subColor: 'pos' },
            ]} />
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Top Whale Positions</div>
                {dashWhales.map(w => {
                  const pc = w.pnl >= 0 ? 'var(--pos)' : 'var(--neg)';
                  return (
                    <div key={w.rank} onClick={() => setModalWhale(w)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--surface-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, color: 'var(--secondary)' }}>{w.av}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{w.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--tertiary)' }}>{w.pos}</div>
                      </div>
                      <div style={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: pc, textAlign: 'right' }}>{w.pnl >= 0 ? '+' : ''}${(w.pnl / 1e3).toFixed(0)}K</div>
                    </div>
                  );
                })}
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Recent Activity</div>
                {dashLive.map((t, i) => {
                  const bg = t.s === 'Buy' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)';
                  const col = t.s === 'Buy' ? '#22c55e' : '#ef4444';
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 12, color: 'var(--quat)', minWidth: 40 }}>{t.t}</div>
                      <div style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, fontWeight: 500, background: bg, color: col, minWidth: 36, textAlign: 'center' }}>{t.s}</div>
                      <div style={{ fontSize: 13, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>${(t.sz / 1e3).toFixed(1)}K</div>
                      <div style={{ fontSize: 13, color: 'var(--secondary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.m}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {active === 'whales' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<WhaleIcon />} title="Whale Watch" />
            <Stats stats={[
              { label: 'Active whales', value: '47', sub: '+3 today', subColor: 'pos' },
              { label: 'Total whale volume (24h)', value: '$14.2M', sub: '+18.4%', subColor: 'pos' },
              { label: 'Avg whale P&L', value: '+$89K', sub: '+12.3%', subColor: 'pos' },
              { label: 'Insider signals', value: '12', sub: '-2 vs yday', subColor: 'neg' },
            ]} />
            <WhaleTable whales={whales} onSelect={setModalWhale} />
          </div>
        )}

        {active === 'live' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<ZapIcon />} title="Live Feed" />
            <Stats stats={[
              { label: 'Trades / min', value: '142', sub: '+23%', subColor: 'pos' },
              { label: 'Buy pressure', value: '62%', sub: 'Bullish', subColor: 'pos' },
              { label: 'Largest trade (1h)', value: '$847K', sub: 'Sell', subColor: 'neg' },
              { label: 'Whale alerts', value: '8', sub: '+5 new', subColor: 'pos' },
            ]} />
            <LiveFeed trades={live} />
          </div>
        )}

        {active === 'flow' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<FlowIcon />} title="Smart Money Flow" />
            <Stats stats={[
              { label: 'Net inflow (24h)', value: '+$3.4M', sub: '+8.2%', subColor: 'pos' },
              { label: 'Top inflow', value: 'Trump 2028', sub: '+$1.2M', subColor: 'pos' },
              { label: 'Top outflow', value: 'BTC $150K', sub: '-$680K', subColor: 'neg' },
              { label: 'Smart money index', value: '74', sub: 'Bullish', subColor: 'pos' },
            ]} />
            <MoneyFlow flows={flow} />
          </div>
        )}

        {active === 'scanner' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<ScanIcon />} title="Market Scanner" />
            <MarketScanner markets={scanner} />
          </div>
        )}

        {active === 'arb' && (
          <div style={{ animation: 'fadeIn 0.25s ease' }}>
            <SectionTitle icon={<ArbIcon />} title="Arbitrage Radar" />
            <Stats stats={[
              { label: 'Active ops', value: '5', sub: '+2 new', subColor: 'pos' },
              { label: 'Max spread', value: '4.2%', sub: 'Profitable', subColor: 'pos' },
              { label: 'Est. profit', value: '$23K', sub: 'After fees', subColor: 'pos' },
              { label: 'Avg hold', value: '4.2h', sub: 'Low risk', subColor: 'pos' },
            ]} />
            <Arbitrage ops={arb} />
          </div>
        )}
      </div>
      <Modal whale={modalWhale} onClose={() => setModalWhale(null)} />
    </div>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
      {icon}
      {title}
    </div>
  );
}
