import React from 'react';
import {StyleSheet, View} from 'react-native';

export const MarketRankingItemSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.skeletonText} />
        <View style={[styles.skeletonText, styles.smallSkeleton]} />
      </View>
      <View style={styles.skeletonText} />
      <View style={styles.skeletonText} />
      <View style={styles.skeletonText} />
      <View style={styles.skeletonRag} />
    </View>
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
  skeletonText: {
    height: 16,
    backgroundColor: '#E5E5E7',
    borderRadius: 4,
    width: '80%',
  },
  smallSkeleton: {
    width: '60%',
    marginTop: 4,
  },
  skeletonRag: {
    height: 20,
    backgroundColor: '#E5E5E7',
    borderRadius: 4,
    width: 50,
  },
});
