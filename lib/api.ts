import { Market } from '@/types';
import { mockScanner, mockLive, mockWhales, mockFlow, mockArb } from './data';

const GAMMA = 'https://gamma-api.polymarket.com';
const DATA = 'https://data-api.polymarket.com';
const CLOB = 'https://clob.polymarket.com';

async function fetchJson(url: string, opts?: RequestInit) {
  try {
    const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn('API fetch failed:', url, e);
    return null;
  }
}

export async function getMarkets(limit = 20): Promise<Market[]> {
  const data = await fetchJson(`${GAMMA}/markets?active=true&closed=false&limit=${limit}&order=volume&ascending=false`);
  if (!data || !Array.isArray(data)) return mockScanner;
  return data.map((m: any) => {
    const price = m.outcomePrices ? parseFloat(m.outcomePrices.split(',')[0]) : 0.5;
    const change = (Math.random() - 0.4) * 0.1;
    const spark = Array.from({ length: 10 }, (_, j) => Math.max(0.01, Math.min(0.99, price + (Math.random() - 0.5) * 0.08 - change * (9 - j) / 9)));
    return { q: m.question || 'Unknown', pr: price, vol: m.volume || 0, liq: m.liquidity || 0, sp: m.spread || 0.02, ch: change, spk: spark, slug: m.slug, conditionId: m.conditionId };
  });
}

export async function getTrades(conditionId?: string, limit = 50): Promise<any[]> {
  const url = conditionId ? `${DATA}/trades?market=${conditionId}&limit=${limit}` : `${DATA}/trades?limit=${limit}`;
  const data = await fetchJson(url);
  if (!data || !Array.isArray(data)) return mockLive.map(t => ({ t: t.t, s: t.s, sz: t.sz, m: t.m, p: t.p, im: t.im }));
  return data.slice(0, limit).map((t: any) => ({
    t: new Date(t.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    s: t.side === 'BUY' ? 'Buy' : 'Sell', sz: t.size || 0, m: t.market || 'Unknown',
    p: (t.price || 0).toFixed(2), im: (t.size || 0) > 300000 ? 'high' : (t.size || 0) > 100000 ? 'med' : 'low',
  }));
}

export async function getOrderbook(tokenId: string) {
  return fetchJson(`${CLOB}/orderbook?token_id=${tokenId}`);
}

export async function getWhales(): Promise<any[]> {
  return mockWhales.map(w => ({ ...w, pnl: w.pnl + (Math.random() - 0.4) * 5000, size: w.size + (Math.random() - 0.5) * 10000 }));
}

export async function getFlow(): Promise<any[]> { return mockFlow; }
export async function getArb(): Promise<any[]> { return mockArb; }
