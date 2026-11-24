import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { fetchSampleEntries } from '../api/gigs';
import StatCard from '../components/StatCard';
import { ErrorCard, LoadingCard } from '../components/RequestStateCards';
import {
  averageRating,
  countGigs,
  earningsPerHour,
  highestValueGig,
  mostCommonCategory,
  totalEarnings,
} from '../lib/metrics';
import { screenStyles } from '../lib/theme';

// Shows metrics calculated from the gig records.
//
// Stage 4: this is the finished Assignment 2 screen. It fetches its own copy of the sample
// records. Replace its state, loadRecords and useEffect with one call to useGigs(), and keep
// the rendering below.

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

export default function GigMetricsScreen() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  async function loadRecords() {
    setIsLoading(true);
    setErrorMessage('');

    try {
      setRecords(await fetchSampleEntries());
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadRecords();
  }, []);

  const topGig = highestValueGig(records);
  const topCategory = mostCommonCategory(records);

  return (
    <ScrollView style={screenStyles.screen} contentContainerStyle={screenStyles.content}>
      {isLoading ? (
        <LoadingCard message="Loading gigs..." />
      ) : errorMessage !== '' ? (
        <ErrorCard message={errorMessage} onRetry={loadRecords} />
      ) : (
        <View style={styles.grid}>
          <StatCard label="Gigs" value={countGigs(records)} />
          <StatCard label="Total earnings" value={formatMoney(totalEarnings(records))} />
          <StatCard label="Average rating" value={`${averageRating(records).toFixed(1)} / 5`} />
          <StatCard label="Most common category" value={topCategory || '-'} />
          <StatCard
            label="Highest-value gig"
            value={topGig ? formatMoney(topGig.value) : '-'}
            note={topGig ? topGig.title : ''}
          />
          <StatCard label="Earnings per hour" value={formatMoney(earningsPerHour(records))} note="Optional" />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});
