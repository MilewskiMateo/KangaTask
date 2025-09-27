import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { MarketRanking } from '@/types/api-types';

interface MarketRankingItemProps {
  ranking: MarketRanking;
  onPress: () => void;
}

export const MarketRankingItem: React.FC<MarketRankingItemProps> = ({ ranking, onPress }) => {
  const getRagColor = (status: 'red' | 'amber' | 'green') => {
    switch (status) {
      case 'green':
        return '#34C759';
      case 'amber':
        return '#FF9500';
      case 'red':
        return '#FF3B30';
      default:
        return '#8E8E93';
    }
  };

  const formatPrice = (price: number) => {
    if (price === 0 || isNaN(price)) return '-';
    return price.toFixed(4);
  };

  const formatSpread = (spread: number) => {
    if (spread === 0 || isNaN(spread)) return '-';
    return `${spread.toFixed(2)}%`;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.marketText}>{ranking.ticker_id}</Text>
        <Text style={styles.currencyText}>
          {ranking.base_currency}/{ranking.quote_currency}
        </Text>
      </View>
      <Text style={styles.priceText}>{formatPrice(ranking.highest_bid)}</Text>
      <Text style={styles.priceText}>{formatPrice(ranking.lowest_ask)}</Text>
      <Text style={styles.spreadText}>{formatSpread(ranking.spread_percentage)}</Text>
      <View style={[styles.ragIndicator, { backgroundColor: getRagColor(ranking.rag_status) }]}>
        <Text style={styles.ragText}>{ranking.rag_status.toUpperCase()}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 8,
    marginVertical: 2,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    gap: 8,
  },
  marketText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  currencyText: {
    fontSize: 10,
    color: '#8E8E93',
    marginTop: 2,
  },
  priceText: {
    fontSize: 12,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  spreadText: {
    fontSize: 12,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  ragIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignItems: 'center',
  },
  ragText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fff',
  },
});
