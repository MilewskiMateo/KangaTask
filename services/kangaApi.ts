import axios from 'axios';
import { MarketPair, MarketSummary, MarketDepth, MarketRanking, MarketDepthAnalysis } from '@/types/api-types';

const KANGA_API_BASE = 'https://public.kanga.exchange/api/market';

export const getMarketPairs = (): Promise<MarketPair[]> =>
  axios.get<MarketPair[]>(`${KANGA_API_BASE}/pairs`).then(res => res.data);

export const getMarketSummary = (): Promise<MarketSummary> =>
  axios.get<MarketSummary>(`${KANGA_API_BASE}/summary`).then(res => res.data);

export const getMarketDepth = (marketId: string): Promise<MarketDepth> =>
  axios.get<MarketDepth>(`${KANGA_API_BASE}/depth/${marketId}`).then(res => res.data);

export const calculateSpreadPercentage = (highestBid: number, lowestAsk: number): number => {
  if (highestBid <= 0 || lowestAsk <= 0) return 0;
  const spread = (lowestAsk - highestBid) / (0.5 * (lowestAsk + highestBid)) * 100;
  return Math.round(spread * 100) / 100;
};

export const determineRagStatus = (spreadPercentage: number, hasValidBid: boolean, hasValidAsk: boolean): 'red' | 'amber' | 'green' => {
  if (!hasValidBid || !hasValidAsk) return 'red';
  return spreadPercentage <= 2 ? 'green' : 'amber';
};

export const getMarketRankings = async (): Promise<MarketRanking[]> => {
  const [pairs, summaryResponse] = await Promise.all([
    getMarketPairs(),
    getMarketSummary()
  ]);

  const summaryMap = new Map();
  summaryResponse.summary.forEach(item => {
    summaryMap.set(item.trading_pairs, item);
  });

  return pairs
    .map(pair => {
      const tradingPair = pair.ticker_id.replace('_', '-');
      const marketData = summaryMap.get(tradingPair);
      
      if (!marketData) return null;

      const highestBid = parseFloat(marketData.highest_bid);
      const lowestAsk = parseFloat(marketData.lowest_ask);
      
      const hasValidBid = !isNaN(highestBid) && highestBid > 0;
      const hasValidAsk = !isNaN(lowestAsk) && lowestAsk > 0;
      
      const spreadPercentage = hasValidBid && hasValidAsk 
        ? calculateSpreadPercentage(highestBid, lowestAsk)
        : 0;
      
      const ragStatus = determineRagStatus(spreadPercentage, hasValidBid, hasValidAsk);

      return {
        ticker_id: pair.ticker_id,
        highest_bid: highestBid,
        lowest_ask: lowestAsk,
        spread_percentage: spreadPercentage,
        rag_status: ragStatus,
        base_currency: pair.base,
        quote_currency: pair.target
      };
    })
    .filter(Boolean) as MarketRanking[];
};

export const analyzeMarketDepth = async (marketId: string): Promise<MarketDepthAnalysis> => {
  const depth = await getMarketDepth(marketId);
  
  const bidPrices = depth.bids.map(item => parseFloat(item.price));
  const askPrices = depth.asks.map(item => parseFloat(item.price));
  const bidQuantities = depth.bids.map(item => parseFloat(item.quantity));
  const askQuantities = depth.asks.map(item => parseFloat(item.quantity));

  return {
    ticker_id: marketId,
    bid_depth: depth.bids.length,
    ask_depth: depth.asks.length,
    bid_price_range: {
      min: Math.min(...bidPrices),
      max: Math.max(...bidPrices)
    },
    ask_price_range: {
      min: Math.min(...askPrices),
      max: Math.max(...askPrices)
    },
    total_bid_quantity: bidQuantities.reduce((sum, qty) => sum + qty, 0),
    total_ask_quantity: askQuantities.reduce((sum, qty) => sum + qty, 0)
  };
};
