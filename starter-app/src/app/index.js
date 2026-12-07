import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { colors, screenStyles } from '../lib/theme';
import { useGigs } from '../context/GigsContext';
import { countGigs, totalEarnings } from '../lib/metrics';

// The signed-in user and the Sign out button are done for you.
//
// Stage 2, step 2: add a summary of the user's gigs from useGigs(): how many there are, and the
// total earnings. Use StatCard (components/StatCard.js) and the functions in lib/metrics.js.

const SCREENS = [
  { route: '/gig-entry', title: 'Gig Entry', description: 'Record a gig you just finished.' },
  { route: '/gig-list', title: 'Gig List', description: 'Browse recent gig records.' },
  { route: '/gig-metrics', title: 'Gig Metrics', description: 'See totals and averages across your gigs.' },
];

export default function DashboardScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const { records = [] } = useGigs();

  const gigsCount = countGigs(records);
  const gigsEarnings = totalEarnings(records)

  return (
    <ScrollView style={screenStyles.screen} contentContainerStyle={screenStyles.content}>
      <StatusBar style="dark" />
      <Text style={screenStyles.title}>Gig Tracker</Text>
      <Text style={screenStyles.body}>
        Signed in as {user.name} ({user.email})
      </Text>

      {/* Stage 2, step 2: the gig summary goes here. */}

      <ScrollView style={styles.summaryRow}>
        {records ? (
          <>
            <ScrollView style={styles.card}>
              <Text>Gigs</Text>
              <Text style={screenStyles.title}>{gigsCount}</Text>
            </ScrollView>
            <ScrollView style={styles.card}>
              <Text>Total Earnings</Text>
              <Text style={screenStyles.title}>{gigsEarnings}</Text>
            </ScrollView>
          </>
        ) : (
          <Text>Loading...</Text>
        )}
      </ScrollView>

      {SCREENS.map((screen) => (
        <Pressable key={screen.route} style={styles.card} onPress={() => router.push(screen.route)}>
          <Text style={styles.cardTitle}>{screen.title}</Text>
          <Text style={screenStyles.body}>{screen.description}</Text>
        </Pressable>
      ))}

      <Pressable style={styles.signOutButton} onPress={signOut}>
        <Text style={styles.signOutLabel}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 4,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.accent,
  },
  // Used by the Stage 2 summary: a row of StatCards.
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  signOutButton: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  signOutLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },
});
