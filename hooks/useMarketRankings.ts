import { useQuery } from '@tanstack/react-query';
import { MarketRanking } from '@/types/api-types';
import { getMarketRankings } from '@/services/kangaApi';

export const useMarketRankings = () => {
  return useQuery<MarketRanking[], Error>({
    queryKey: ['marketRankings'],
    queryFn: getMarketRankings,
    retry: 2,
    staleTime: 30 * 1000, // 30 seconds
    refetchOnWindowFocus: true,
  });
};
