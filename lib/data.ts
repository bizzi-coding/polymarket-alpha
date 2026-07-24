import { Whale, LiveTrade, Flow, Market, ArbOp } from '@/types';

export const mockWhales: Whale[] = [
  { rank: 1, addr: "0x7a2f...f4e9", name: "DeepFunder", pos: "Yes — Trump wins 2028", size: 2840000, pnl: 412000, wr: 78, streak: 7, tags: ["whale","insider"], side: "yes", last: "2m", av: "DF", hist: [180000,245000,312000,298000,356000,389000,412000] },
  { rank: 2, addr: "0x3b1c...a8c2", name: "PolyGiant", pos: "No — BTC above $150K", size: 1950000, pnl: 287000, wr: 71, streak: 4, tags: ["whale"], side: "no", last: "5m", av: "PG", hist: [120000,156000,198000,234000,267000,278000,287000] },
  { rank: 3, addr: "0x9f4e...d1b7", name: "InsiderX", pos: "Yes — Fed rate cut July", size: 1560000, pnl: 534000, wr: 84, streak: 9, tags: ["insider"], side: "yes", last: "1m", av: "IX", hist: [89000,156000,234000,312000,398000,456000,534000] },
  { rank: 4, addr: "0x2c8a...e5a3", name: "MM_Alpha", pos: "Yes — ETH ETF EU", size: 1200000, pnl: 89000, wr: 62, streak: 3, tags: ["mm"], side: "yes", last: "12m", av: "MA", hist: [45000,56000,67000,78000,82000,86000,89000] },
  { rank: 5, addr: "0x5d0b...b9f1", name: "NewWhale_99", pos: "No — S&P 500 ATH", size: 980000, pnl: -45000, wr: 45, streak: -2, tags: ["new"], side: "no", last: "8m", av: "NW", hist: [12000,8900,5600,1200,-8000,-23000,-45000] },
  { rank: 6, addr: "0x1e7c...c4d8", name: "VaultDAO", pos: "Yes — Ukraine peace", size: 870000, pnl: 198000, wr: 69, streak: 5, tags: ["whale"], side: "yes", last: "15m", av: "VD", hist: [23000,45000,67000,89000,123000,156000,198000] },
  { rank: 7, addr: "0x8a3f...f2e6", name: "SignalPro", pos: "No — TikTok banned", size: 650000, pnl: 321000, wr: 81, streak: 6, tags: ["insider"], side: "no", last: "3m", av: "SP", hist: [56000,89000,123000,167000,212000,267000,321000] },
  { rank: 8, addr: "0x4b9a...a1c5", name: "FreshCapital", pos: "Yes — AI regulation", size: 420000, pnl: 67000, wr: 58, streak: 2, tags: ["new"], side: "yes", last: "22m", av: "FC", hist: [12000,23000,34000,45000,51000,60000,67000] },
  { rank: 9, addr: "0x6d2e...c8f4", name: "DarkPool", pos: "Yes — Recession 2026", size: 2100000, pnl: 156000, wr: 66, streak: 4, tags: ["whale","mm"], side: "yes", last: "7m", av: "DP", hist: [23000,45000,67000,89000,112000,134000,156000] },
  { rank: 10, addr: "0x1a9b...e3d7", name: "NancyTracker", pos: "No — EV mandate", size: 380000, pnl: 189000, wr: 87, streak: 11, tags: ["insider"], side: "no", last: "4m", av: "NT", hist: [12000,34000,56000,78000,102000,145000,189000] },
];

export const mockLive: LiveTrade[] = [
  { t: "14:32", s: "Buy", sz: 284000, m: "Will Trump win 2028?", p: "0.62", im: "high" },
  { t: "14:31", s: "Sell", sz: 156000, m: "BTC above $150K by Dec?", p: "0.38", im: "med" },
  { t: "14:30", s: "Buy", sz: 89000, m: "Fed rate cut in July?", p: "0.71", im: "low" },
  { t: "14:28", s: "Buy", sz: 452000, m: "Will Trump win 2028?", p: "0.62", im: "high" },
  { t: "14:27", s: "Sell", sz: 67000, m: "ETH ETF approved in EU?", p: "0.45", im: "low" },
  { t: "14:25", s: "Buy", sz: 123000, m: "S&P 500 ATH this month?", p: "0.53", im: "med" },
  { t: "14:24", s: "Buy", sz: 567000, m: "Ukraine peace deal by Aug?", p: "0.29", im: "high" },
  { t: "14:22", s: "Sell", sz: 234000, m: "TikTok banned in US?", p: "0.67", im: "med" },
  { t: "14:20", s: "Buy", sz: 78000, m: "AI regulation passed?", p: "0.41", im: "low" },
  { t: "14:18", s: "Buy", sz: 912000, m: "Will Trump win 2028?", p: "0.63", im: "high" },
  { t: "14:15", s: "Sell", sz: 345000, m: "BTC above $150K by Dec?", p: "0.37", im: "high" },
  { t: "14:12", s: "Buy", sz: 156000, m: "Fed rate cut in July?", p: "0.72", im: "med" },
  { t: "14:10", s: "Buy", sz: 67000, m: "ETH ETF approved in EU?", p: "0.46", im: "low" },
  { t: "14:08", s: "Sell", sz: 445000, m: "S&P 500 ATH this month?", p: "0.52", im: "high" },
  { t: "14:05", s: "Buy", sz: 223000, m: "Ukraine peace deal by Aug?", p: "0.30", im: "med" },
];

export const mockFlow: Flow[] = [
  { n: "Will Trump win 2028?", in: 1240000, out: 340000, net: 900000 },
  { n: "Fed rate cut in July?", in: 890000, out: 120000, net: 770000 },
  { n: "Ukraine peace deal by Aug?", in: 670000, out: 89000, net: 581000 },
  { n: "ETH ETF approved in EU?", in: 450000, out: 230000, net: 220000 },
  { n: "AI regulation passed?", in: 340000, out: 180000, net: 160000 },
  { n: "BTC above $150K by Dec?", in: 210000, out: 680000, net: -470000 },
  { n: "Recession in 2026?", in: 180000, out: 420000, net: -240000 },
  { n: "TikTok banned in US?", in: 120000, out: 340000, net: -220000 },
];

export const mockScanner: Market[] = [
  { q: "Will Trump win 2028?", pr: 0.62, vol: 8420000, liq: 2100000, sp: 0.02, ch: 0.04, spk: [0.54,0.55,0.53,0.56,0.58,0.57,0.59,0.60,0.61,0.62] },
  { q: "Fed rate cut in July?", pr: 0.71, vol: 5340000, liq: 1450000, sp: 0.01, ch: 0.08, spk: [0.61,0.62,0.63,0.64,0.66,0.67,0.68,0.69,0.70,0.71] },
  { q: "BTC above $150K by Dec?", pr: 0.38, vol: 6780000, liq: 1890000, sp: 0.03, ch: -0.05, spk: [0.45,0.44,0.43,0.42,0.41,0.40,0.39,0.38,0.38,0.38] },
  { q: "ETH ETF approved in EU?", pr: 0.45, vol: 3210000, liq: 980000, sp: 0.02, ch: 0.02, spk: [0.41,0.42,0.41,0.43,0.42,0.43,0.44,0.44,0.45,0.45] },
  { q: "S&P 500 ATH this month?", pr: 0.53, vol: 4120000, liq: 1120000, sp: 0.01, ch: -0.01, spk: [0.55,0.54,0.55,0.54,0.54,0.53,0.54,0.53,0.53,0.53] },
  { q: "Ukraine peace deal by Aug?", pr: 0.29, vol: 2890000, liq: 760000, sp: 0.02, ch: 0.03, spk: [0.24,0.25,0.25,0.26,0.26,0.27,0.27,0.28,0.28,0.29] },
  { q: "TikTok banned in US?", pr: 0.67, vol: 1980000, liq: 540000, sp: 0.03, ch: -0.02, spk: [0.71,0.70,0.70,0.69,0.69,0.68,0.68,0.67,0.67,0.67] },
  { q: "AI regulation passed?", pr: 0.41, vol: 1560000, liq: 420000, sp: 0.02, ch: 0.01, spk: [0.38,0.39,0.39,0.40,0.40,0.40,0.41,0.41,0.41,0.41] },
];

export const mockArb: ArbOp[] = [
  { a: "Trump wins 2028", b: "Democrat loses 2028", pa: 0.62, pb: 0.35, d: 0.03, pr: 8400, l: 2100000 },
  { a: "BTC > $150K", b: "BTC < $150K", pa: 0.38, pb: 0.59, d: 0.03, pr: 6200, l: 1890000 },
  { a: "Rate cut YES", b: "Rate hike YES", pa: 0.71, pb: 0.22, d: 0.07, pr: 12300, l: 1450000 },
  { a: "ETH ETF EU YES", b: "ETH ETF EU NO", pa: 0.45, pb: 0.52, d: 0.03, pr: 5100, l: 980000 },
  { a: "Peace deal YES", b: "Escalation YES", pa: 0.29, pb: 0.64, d: 0.07, pr: 9800, l: 760000 },
];
