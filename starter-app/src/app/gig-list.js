import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { fetchSampleEntries } from '../api/gigs';
import GigCard from '../components/GigCard';
import { EmptyCard, ErrorCard, LoadingCard } from '../components/RequestStateCards';
import { screenStyles } from '../lib/theme';

// Lists the gig records.
//
// Stage 4: this is the finished Assignment 2 screen. It fetches its own copy of the sample
// records. Replace its state, loadRecords and useEffect with one call to useGigs(), and keep
// the rendering below.

export default function GigListScreen() {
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

  return (
    <View style={[screenStyles.screen, styles.container]}>
      {isLoading ? (
        <LoadingCard message="Loading gigs..." />
      ) : errorMessage !== '' ? (
        <ErrorCard message={errorMessage} onRetry={loadRecords} />
      ) : records.length === 0 ? (
        <EmptyCard title="No gigs yet." message="Gigs you record will appear here." />
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <GigCard gig={item} />}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16,
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
  },
});
