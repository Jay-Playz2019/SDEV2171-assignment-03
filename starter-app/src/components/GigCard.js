import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../lib/theme';

// One gig record, as a card.
//
// Props:
//   gig   one gig record: { id, date, title, category, value, rating, notes?, details? }

export default function GigCard({ gig }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{gig.title}</Text>
        <Text style={styles.value}>${gig.value.toFixed(2)}</Text>
      </View>

      <Text style={styles.meta}>
        {gig.category} · {gig.date} · Rating {gig.rating}/5
      </Text>

      {gig.notes ? <Text style={styles.notes}>{gig.notes}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 6,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  value: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.accent,
  },
  meta: {
    fontSize: 13,
    color: colors.textMuted,
  },
  notes: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
  },
});
