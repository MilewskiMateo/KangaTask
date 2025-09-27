import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { MarketRanking } from '@/types/api-types';
import { useMarketRankings } from '@/hooks/useMarketRankings';
import { MarketRankingItem } from './MarketRankingItem';
import { MarketRankingItemSkeleton } from './MarketRankingItemSkeleton';

type SortOption = 'name' | 'spread' | 'bid' | 'ask' | 'rag';
type SortDirection = 'asc' | 'desc';

export const MarketRankingList = () => {
  const { data: rankings = [], isLoading, error, refetch, isRefetching } = useMarketRankings();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const filteredAndSortedRankings = useMemo(() => {
    let filtered = rankings.filter(ranking =>
      ranking.ticker_id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      let result = 0;

      switch (sortBy) {
        case 'name':
          result = a.ticker_id.localeCompare(b.ticker_id);
          break;
        case 'spread':
          result = a.spread_percentage - b.spread_percentage;
          break;
        case 'bid':
          result = a.highest_bid - b.highest_bid;
          break;
        case 'ask':
          result = a.lowest_ask - b.lowest_ask;
          break;
        case 'rag':
          const ragOrder = { 'green': 0, 'amber': 1, 'red': 2 };
          result = ragOrder[a.rag_status] - ragOrder[b.rag_status];
          break;
        default:
          return 0;
      }

      return sortDirection === 'desc' ? -result : result;
    });

    return filtered;
  }, [rankings, searchQuery, sortBy, sortDirection]);

  const handleSort = (column: SortOption) => {
    if (sortBy === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (column: SortOption) => {
    if (sortBy !== column) return '';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const handleMarketPress = (ranking: MarketRanking) => {
    router.push({
      pathname: '/market-depth',
      params: { marketId: ranking.ticker_id }
    });
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Ranking Rynków</Text>
        </View>
        <View style={styles.listContainer}>
          {Array.from({ length: 5 }).map((_, index) => (
            <MarketRankingItemSkeleton key={index} />
          ))}
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Nie udało się załadować danych rynkowych</Text>
        <Text style={styles.errorDetails}>{error.message}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>Spróbuj ponownie</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ranking Rynków</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Szukaj rynków..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholderTextColor="#999"
      />

      <View style={styles.tableHeader}>
        <TouchableOpacity
          style={styles.headerColumn}
          onPress={() => handleSort('name')}
        >
          <Text style={[styles.headerText, sortBy === 'name' && styles.activeHeaderText]}>
            Nazwa rynku {getSortIcon('name')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerColumn}
          onPress={() => handleSort('bid')}
        >
          <Text style={[styles.headerText, sortBy === 'bid' && styles.activeHeaderText]}>
            Highest BID {getSortIcon('bid')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerColumn}
          onPress={() => handleSort('ask')}
        >
          <Text style={[styles.headerText, sortBy === 'ask' && styles.activeHeaderText]}>
            Lowest ASK {getSortIcon('ask')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerColumn}
          onPress={() => handleSort('spread')}
        >
          <Text style={[styles.headerText, sortBy === 'spread' && styles.activeHeaderText]}>
            Spread {getSortIcon('spread')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerColumn}
          onPress={() => handleSort('rag')}
        >
          <Text style={[styles.headerText, sortBy === 'rag' && styles.activeHeaderText]}>
            RAG {getSortIcon('rag')}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredAndSortedRankings}
        renderItem={({ item }) => (
          <MarketRankingItem
            ranking={item}
            onPress={() => handleMarketPress(item)}
          />
        )}
        keyExtractor={(item) => item.ticker_id}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
          />
        }
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  searchInput: {
    backgroundColor: '#fff',
    margin: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    fontSize: 14,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  headerColumn: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 2,
    borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center'
  },
  headerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1C1C1E',
    textAlign: 'center',
  },
  activeHeaderText: {
    color: '#007AFF',
    fontWeight: '700',
  },
  listContainer: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorDetails: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
