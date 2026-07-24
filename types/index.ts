export interface Whale {
  rank: number;
  addr: string;
  name: string;
  pos: string;
  size: number;
  pnl: number;
  wr: number;
  streak: number;
  tags: string[];
  side: 'yes' | 'no';
  last: string;
  av: string;
  hist: number[];
}

export interface LiveTrade {
  t: string;
  s: 'Buy' | 'Sell';
  sz: number;
  m: string;
  p: string;
  im: 'high' | 'med' | 'low';
}

export interface Flow {
  n: string;
  in: number;
  out: number;
  net: number;
}

export interface Market {
  q: string;
  pr: number;
  vol: number;
  liq: number;
  sp: number;
  ch: number;
  spk: number[];
  slug?: string;
  conditionId?: string;
}

export interface ArbOp {
  a: string;
  b: string;
  pa: number;
  pb: number;
  d: number;
  pr: number;
  l: number;
}
