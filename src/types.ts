export type MarketCategory = 
  | 'US stocks'
  | 'World stocks'
  | 'Crypto'
  | 'Futures'
  | 'Forex'
  | 'Government bonds'
  | 'Corporate bonds'
  | 'ETFs'
  | 'Economy';

export interface PricePoint {
  time: string;
  price: number;
  volume?: number;
}

export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategory | 'Indices';
  price: number;
  change: number;
  changePercent: number;
  badgeNumber?: string; // e.g. '500', '100', '30'
  badgeColor?: string;  // e.g. 'bg-bear-red', 'bg-[#00A1D6]', 'bg-[#008DD5]'
  badgeBg?: string;
  badgeText?: string;
  currency?: string;
  marketCap?: string;
  volume?: string;
  peRatio?: number;
  high52w?: number;
  low52w?: number;
  dayHigh?: number;
  dayLow?: number;
  description?: string;
  technicalSentiment?: 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell';
  rsi?: number;
  yield?: string;
  history: PricePoint[];
  tags?: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  relatedSymbol?: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  snippet: string;
  url?: string;
}

export interface MarketOverviewStats {
  vix: number;
  fearGreedIndex: number;
  fearGreedLabel: string;
  advancing: number;
  declining: number;
  unchanged: number;
}
