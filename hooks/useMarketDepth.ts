import { useQuery } from '@tanstack/react-query';
import { MarketDepthAnalysis } from '@/types/api-types';
import { analyzeMarketDepth } from '@/services/kangaApi';

export const useMarketDepth = (marketId: string) => {
  return useQuery<MarketDepthAnalysis, Error>({
    queryKey: ['marketDepth', marketId],
    queryFn: () => analyzeMarketDepth(marketId),
    retry: 2,
    staleTime: 30 * 1000, // 30 seconds
    refetchOnWindowFocus: true,
    enabled: !!marketId,
  });
};
