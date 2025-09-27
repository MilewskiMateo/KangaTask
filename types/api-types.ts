export interface MarketPair {
  ticker_id: string;
  base: string;
  target: string;
}

export interface MarketSummaryItem {
  trading_pairs: string;
  lowest_price_24h: string;
  highest_price_24h: string;
  highest_bid: string;
  lowest_ask: string;
  base_volume: string;
  quote_volume: string;
  last_price: string;
  price_change_percent_24h: string;
}

export interface MarketSummary {
  timestamp: string;
  summary: MarketSummaryItem[];
}

export interface MarketDepthItem {
  price: string;
  quantity: string;
}

export interface MarketDepth {
  timestamp: string;
  bids: MarketDepthItem[];
  asks: MarketDepthItem[];
}

export interface MarketRanking {
  ticker_id: string;
  highest_bid: number;
  lowest_ask: number;
  spread_percentage: number;
  rag_status: 'red' | 'amber' | 'green';
  base_currency: string;
  quote_currency: string;
}

export interface MarketDepthAnalysis {
  ticker_id: string;
  bid_depth: number;
  ask_depth: number;
  bid_price_range: { min: number; max: number };
  ask_price_range: { min: number; max: number };
  total_bid_quantity: number;
  total_ask_quantity: number;
}
